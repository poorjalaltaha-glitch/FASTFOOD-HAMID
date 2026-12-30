import { BRAND_IMAGES, CONTACT_INFO } from '../data/hamidData';
import { SafeImage } from './SafeImage';

interface PromoComboBannerProps {
  variant?: 'home' | 'menu';
}

export function PromoComboBanner({ variant = 'home' }: PromoComboBannerProps) {
  const isMenu = variant === 'menu';

  return (
    <div className="rounded-xl overflow-hidden bg-surface-container border border-tertiary/40 grid grid-cols-1 lg:grid-cols-12 items-stretch">
      <div
        className={`lg:col-span-7 ${
          isMenu ? 'p-8 md:p-10 gap-4' : 'p-8 md:p-12 gap-5'
        } flex flex-col justify-center`}
      >
        <span className="self-start px-3.5 py-1 rounded-full bg-secondary text-on-secondary font-label text-label-sm tabular-nums">
          پیشنهاد ویژه نمونه — ۲۰٪ تخفیف
        </span>
        <h2
          className={
            isMenu
              ? 'font-headline text-headline-lg text-on-surface'
              : 'font-display text-display-lg-mobile md:text-headline-lg text-on-surface'
          }
        >
          {isMenu ? 'پکیج اقتصادی دو نفره حمید' : 'کمبوی دو نفره سرآشپز حمید'}
        </h2>
        <p
          className={`font-body ${
            isMenu ? 'text-body-md' : 'text-body-lg'
          } text-on-surface-variant max-w-prose text-pretty`}
        >
          {isMenu
            ? 'دوبل چیزبرگر ذغالی + ۴ تکه بال سوخاری + سیب‌زمینی ویژه با دیپ پنیر. (محتوای نمونه و قابل ویرایش)'
            : 'شامل یک دوبل برگر ذغالی، ۴ تکه بال سوخاری، سیب‌زمینی ویژه با دیپ پنیر و دو نوشیدنی خنک. (آفر نمونه جهت نمایش)'}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-headline text-headline-md text-secondary tabular-nums">
            ۴۶۰,۰۰۰ تومان
          </span>
          <span className="font-body text-body-md text-outline line-through tabular-nums">
            ۵۷۵,۰۰۰ تومان
          </span>
        </div>
        <div className="pt-2">
          <a
            href={CONTACT_INFO.phoneHref}
            className={`inline-flex items-center justify-center gap-2 min-h-[48px] ${
              isMenu ? 'px-6' : 'px-7'
            } py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 shadow-lg shadow-primary/30 transition-opacity duration-state-change`}
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              call
            </span>
            <span>
              {isMenu ? 'سفارش تلفنی این پکیج' : 'تماس و سفارش این کمبو'}
            </span>
          </a>
        </div>
      </div>
      <div className="lg:col-span-5 min-h-[240px] lg:min-h-[260px]">
        <SafeImage
          src={BRAND_IMAGES.offerCombo}
          alt={isMenu ? 'پکیج ویژه فست‌فود حمید' : 'کمبوی ویژه فست‌فود حمید'}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
