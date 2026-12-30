import {
  ABOUT_VALUES,
  BRAND_IMAGES,
  CATEGORIES,
  CONTACT_INFO,
  type FoodCategory,
  type RoutePage,
} from '../data/hamidData';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (
    page: RoutePage,
    options?: { category?: FoodCategory; productId?: string }
  ) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      {/* About Hero */}
      <section className="relative overflow-hidden border-b border-outline-variant bg-surface-container-low py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5 animate-fade-up">
            <span className="self-start px-3.5 py-1 rounded-full bg-secondary/15 text-secondary border border-secondary/30 font-label text-label-sm">
              معرفی مجموعه (متن نمونه قابل ویرایش)
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              درباره فست‌فود حمید
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
              فست‌فود حمید؛ طعم خوشمزه‌ای که فراموش نمی‌کنی! ما با هدف ارائه غذاهای تازه، داغ و خوش‌طعم در محیطی مدرن و صمیمی کنار شما هستیم.
            </p>
            <p className="font-body text-body-md text-outline text-pretty">
              توضیح: متون این صفحه به‌عنوان نمونه طراحی شده‌اند تا پس از تکمیل اطلاعات واقعی تاریخچه و مجموعه، به‌راحتی جایگزین شوند.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-tertiary/30 bg-surface-container shadow-2xl shadow-primary/10">
              <SafeImage
                src={BRAND_IMAGES.heroFeast}
                alt="فست‌فود حمید"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story & Food Variety */}
      <section className="py-12 lg:py-14 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-6 bg-surface-container border border-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-4">
          <h2 className="font-headline text-headline-md text-on-surface">
            داستان برند فست‌فود حمید (نمونه)
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            داستان فست‌فود حمید بر پایه یک اصل ساده شکل گرفته است: احترام به ذائقه مشتری و استفاده از مواد اولیه باکیفیت. هر سفارش پس از تماس شما به‌صورت تازه آماده می‌شود تا طعم واقعی غذا حفظ گردد.
          </p>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            این بخش برای درج داستان واقعی شکل‌گیری، سال تأسیس و چشم‌انداز مجموعه در نظر گرفته شده است.
          </p>
        </div>

        <div className="lg:col-span-6 bg-surface-container border border-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-4">
          <h2 className="font-headline text-headline-md text-on-surface">
            تنوع منوی فست‌فود حمید
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            منوی ما شش دسته‌بندی اصلی و محبوب را پوشش می‌دهد:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onNavigate('menu', { category: cat.id })}
                className="px-4 py-3 rounded-lg bg-surface-container-high border border-outline-variant hover:border-secondary font-headline text-title-md text-on-surface text-center transition-colors"
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Values & Why Choose Us */}
      <section className="py-12 lg:py-14 bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="mb-8 lg:mb-10">
            <h2 className="font-headline text-headline-lg text-on-surface mb-2">
              چرا فست‌فود حمید؟
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              ارزش‌های کلیدی ما در آماده‌سازی و ارسال هر سفارش
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_VALUES.map((val) => (
              <article
                key={val.title}
                className="bg-surface-container border border-outline-variant rounded-lg p-6 flex flex-col gap-3"
              >
                <span
                  className="material-symbols-outlined text-secondary text-[24px]"
                  aria-hidden="true"
                >
                  {val.icon}
                </span>
                <h3 className="font-headline text-title-lg text-on-surface">
                  {val.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {val.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final Telephone CTA */}
      <section className="py-12 lg:py-14 max-w-4xl mx-auto px-4 md:px-8 text-center">
        <div className="bg-surface-container border border-outline-variant rounded-xl p-8 md:p-10 flex flex-col items-center gap-4">
          <h2 className="font-headline text-headline-lg text-on-surface">
            آماده تجربه یک طعم متفاوت هستید؟
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            منوی غذاهای ما را ببینید یا برای سفارش تلفنی مستقیماً با ما تماس بگیرید.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 shadow-lg shadow-primary/30 transition-opacity"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                call
              </span>
              <span>تماس برای سفارش</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-md bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              <span>مشاهده منو</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
