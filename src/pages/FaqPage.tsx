import { CONTACT_INFO, FAQ_ITEMS } from '../data/hamidData';
import { FaqAccordion } from '../components/FaqAccordion';

export function FaqPage() {
  return (
    <>
      {/* FAQ Hero */}
      <section className="border-b border-outline-variant bg-surface-container-low py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 md:px-8 flex flex-col gap-4 text-center items-center animate-fade-up">
          <span className="px-3.5 py-1 rounded-full bg-secondary/15 text-secondary border border-secondary/30 font-label text-label-sm">
            پاسخ به پرسش‌های شما (متن نمونه)
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
            سؤالات متداول
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
            پاسخ پرسش‌های رایج درباره سفارش تلفنی، منوی غذا، آدرس و ساعات کاری فست‌فود حمید.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-12 lg:py-14 max-w-4xl mx-auto px-4 md:px-8">
        <FaqAccordion items={FAQ_ITEMS} variant="page" />

        {/* Support CTA */}
        <div className="mt-10 bg-surface-container border border-tertiary/40 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-2 text-center sm:text-right">
            <h2 className="font-headline text-title-lg text-on-surface">
              سؤال دیگری دارید؟
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              همکاران ما پاسخگوی تماس تلفنی شما هستند.
            </p>
          </div>
          <a
            href={CONTACT_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 shadow-lg shadow-primary/30 whitespace-nowrap transition-opacity"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              call
            </span>
            <span>تماس با فست‌فود حمید</span>
          </a>
        </div>
      </section>
    </>
  );
}
