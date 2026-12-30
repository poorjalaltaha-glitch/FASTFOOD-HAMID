import { useState } from 'react';
import {
  BRAND_IMAGES,
  CATEGORIES,
  CONTACT_INFO,
  FAQ_ITEMS,
  FILTER_OPTIONS,
  HOME_VALUES,
  MENU_ITEMS,
  TESTIMONIALS,
  type FoodCategory,
  type ProductItem,
  type RoutePage,
} from '../data/hamidData';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';
import { ProductModal } from '../components/ProductModal';
import { PromoComboBanner } from '../components/PromoComboBanner';
import { FaqAccordion } from '../components/FaqAccordion';
import { ContactMapCard } from '../components/ContactMapCard';

interface HomePageProps {
  onNavigate: (
    page: RoutePage,
    options?: { category?: FoodCategory; productId?: string }
  ) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>('همه');
  const [modalItem, setModalItem] = useState<ProductItem | null>(null);

  const featuredItems = MENU_ITEMS.filter((item) => item.featuredOnHome);
  const visibleItems =
    selectedCategory === 'همه'
      ? featuredItems
      : featuredItems.filter((item) => item.category === selectedCategory);

  const homeFaqs = FAQ_ITEMS.filter((f) => f.featuredOnHome);

  const handleCategorySelect = (cat: FoodCategory) => {
    setSelectedCategory(cat);
    const el = document.getElementById('popular-menu');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* 1. Hero Section */}
      <section
        id="hero"
        className="relative overflow-hidden border-b border-outline-variant bg-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Hero Copy */}
          <div className="lg:col-span-6 flex flex-col gap-5 lg:gap-6 animate-fade-up order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-surface-container-high border border-tertiary/40">
              <span
                className="inline-block w-2.5 h-2.5 rounded-full bg-success"
                aria-hidden="true"
              />
              <span className="font-label text-label-sm text-secondary">
                آماده دریافت سفارش تلفنی — داغ و تازه
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              فست‌فود حمید؛ طعم خوشمزه‌ای که فراموش نمی‌کنی!
            </h1>

            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty max-w-prose">
              با طعم‌های جذاب و غذاهای خوشمزه، تجربه‌ای متفاوت از فست‌فود داشته باش. برگرهای ذغالی، پیتزاهای کش‌دار، سوخاری ترد و فلافل لبنانی اصیل با ارسال سریع.
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <a
                href="#popular-menu"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('popular-menu')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] lg:min-h-[52px] px-4 sm:px-7 py-3 rounded-md bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 active:scale-95 transition-transform duration-state-change shadow-lg shadow-secondary/20 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  restaurant_menu
                </span>
                <span>مشاهده منو</span>
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] lg:min-h-[52px] px-4 sm:px-7 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 active:scale-95 transition-transform duration-state-change shadow-lg shadow-primary/35 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  call
                </span>
                <span>تماس برای سفارش</span>
              </a>
            </div>

            {/* Quick Trust Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-outline-variant/60">
              <div>
                <p className="font-headline text-title-lg text-secondary tabular-nums">
                  +۲۵
                </p>
                <p className="font-label text-label-sm text-on-surface-variant">
                  آیتم متنوع منو
                </p>
              </div>
              <div>
                <p className="font-headline text-title-lg text-secondary tabular-nums">
                  ۱۰۰٪
                </p>
                <p className="font-label text-label-sm text-on-surface-variant">
                  مواد تازه روزانه
                </p>
              </div>
              <div>
                <p className="font-headline text-title-lg text-secondary tabular-nums">
                  ۳۰ دقیقه
                </p>
                <p className="font-label text-label-sm text-on-surface-variant">
                  آماده‌سازی و ارسال نمونه
                </p>
              </div>
            </div>
          </div>

          {/* Hero Food Photography */}
          <div className="lg:col-span-6 relative order-1 lg:order-2">
            <div className="relative rounded-xl overflow-hidden border border-tertiary/30 shadow-2xl shadow-primary/15 bg-surface-container">
              <SafeImage
                src={BRAND_IMAGES.heroFeast}
                alt="میز غذاهای فست‌فود حمید شامل برگر، پیتزا و سیب‌زمینی"
                className="w-full aspect-[16/10] object-cover hover:scale-105 transition-transform duration-surface-enter"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 right-3 left-3 sm:bottom-4 sm:right-4 sm:left-4 flex items-center justify-between gap-4 bg-surface/85 backdrop-blur-md border border-outline-variant rounded-lg p-3 sm:p-4">
                <div>
                  <p className="font-headline text-title-md text-on-surface">
                    پیشنهاد سرآشپز حمید
                  </p>
                  <p className="font-label text-label-sm text-secondary">
                    سفارش مستقیم تلفنی بدون کارمزد
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-primary text-on-primary font-label text-label-sm whitespace-nowrap shrink-0">
                  تضمین تازگی
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Food Categories */}
      <section id="categories" className="py-12 lg:py-16 max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 lg:mb-10">
          <div>
            <h2 className="font-headline text-headline-md lg:text-headline-lg text-on-surface mb-2">
              دسته‌بندی‌های خوشمزه
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              هر دسته‌بندی را انتخاب کن تا غذاهای محبوب همان بخش را ببینی.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="font-label text-label-lg text-secondary hover:underline inline-flex items-center gap-1 self-start md:self-auto"
          >
            <span>مشاهده همه غذاها</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategorySelect(cat.id)}
              className={`group relative rounded-lg overflow-hidden bg-surface-container border transition-colors duration-state-change text-right ${
                selectedCategory === cat.id
                  ? 'border-secondary'
                  : 'border-outline-variant hover:border-secondary'
              }`}
            >
              <div className="aspect-[4/3] overflow-hidden bg-surface-container-high">
                <SafeImage
                  src={cat.image}
                  alt={cat.title}
                  fallbackIcon={cat.icon}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                />
              </div>
              <div className="p-3 lg:p-3.5 flex items-center justify-between gap-1">
                <span className="font-headline text-title-md text-on-surface truncate">
                  {cat.title}
                </span>
                <span
                  className="material-symbols-outlined text-secondary text-[18px] shrink-0"
                  aria-hidden="true"
                >
                  {cat.icon}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Popular Food Section */}
      <section
        id="popular-menu"
        className="py-12 lg:py-16 bg-surface-container-low border-y border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 lg:mb-10">
            <div>
              <h2 className="font-headline text-headline-md lg:text-headline-lg text-on-surface mb-2">
                محبوب‌ترین غذاهای فست‌فود حمید
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                قیمت‌ها به‌صورت نمونه و قابل ویرایش درج شده‌اند. برای سفارش فوری روی دکمه تماس کلیک کنید.
              </p>
            </div>

            {/* Filter Pills */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="فیلتر دسته‌بندی غذا"
            >
              {FILTER_OPTIONS.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 lg:px-4 py-1.5 lg:py-2 rounded-full font-label text-label-sm lg:text-label-lg transition-colors duration-state-change whitespace-nowrap ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visibleItems.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                variant="home"
                onViewDetails={(selected) => setModalItem(selected)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Special Offer Banner */}
      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 md:px-8">
        <PromoComboBanner variant="home" />
      </section>

      {/* 5. Why Choose Hamid Fast Food & About Us */}
      <section
        id="about"
        className="py-12 lg:py-16 bg-surface-container-low border-y border-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <h2 className="font-headline text-headline-md lg:text-headline-lg text-on-surface">
              درباره فست‌فود حمید
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              فست‌فود حمید با تمرکز بر کیفیت مواد اولیه، پخت بهداشتی و طعم‌های به‌یادماندنی شکل گرفته است. ما باور داریم یک فست‌فود خوب باید هم سریع باشد و هم باکیفیت؛ از برگرهای دست‌ساز ذغالی گرفته تا فلافل لبنانی ترد و پیتزاهای تازه.
            </p>
            <p className="font-body text-body-md text-outline">
              متن معرفی بالا به‌صورت نمونه درج شده و به‌سادگی قابل ویرایش با داستان واقعی رستوران شماست.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="self-start inline-flex items-center gap-1.5 font-label text-label-lg text-secondary hover:underline"
            >
              <span>بیشتر درباره ما بخوانید</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
            </button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {HOME_VALUES.map((val) => (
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

      {/* 6. Testimonials (Clearly Marked Sample) */}
      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 md:px-8">
        <div className="mb-8 lg:mb-10">
          <h2 className="font-headline text-headline-md lg:text-headline-lg text-on-surface mb-2">
            نظرات مشتریان (محتوای نمونه)
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            نمونه‌ای از بازخورد مشتریان که می‌توانید با نظرات واقعی جایگزین کنید.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.author}
              className="bg-surface-container border border-outline-variant rounded-lg p-6 flex flex-col gap-4"
            >
              <div className="flex items-center gap-1 text-secondary" aria-label="امتیاز ۵ از ۵">
                {Array.from({ length: t.stars }).map((_, idx) => (
                  <span
                    key={idx}
                    className="material-symbols-outlined material-icon-filled text-[18px]"
                    aria-hidden="true"
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                {t.quote}
              </p>
              <p className="font-label text-label-sm text-secondary">{t.author}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="py-12 lg:py-16 bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <div className="flex flex-col items-center gap-2 mb-8 text-center">
            <h2 className="font-headline text-headline-md lg:text-headline-lg text-on-surface">
              سوالات متداول
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="font-label text-label-sm text-secondary hover:underline"
            >
              مشاهده همه سؤالات متداول
            </button>
          </div>
          <FaqAccordion items={homeFaqs} variant="home" />
        </div>
      </section>

      {/* 8. Contact, Map & Final Call to Order */}
      <section id="contact" className="py-12 lg:py-16 max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 bg-surface-container border border-outline-variant rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <span className="self-start px-3 py-1 rounded-full bg-primary/20 text-secondary font-label text-label-sm">
                اطلاعات تماس و سفارش (نمونه)
              </span>
              <h2 className="font-headline text-headline-md lg:text-headline-lg text-on-surface">
                گرسنه‌ای؟ همین حالا تماس بگیر!
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                برای ثبت سفارش تلفنی یا اطلاع از زمان تحویل، مستقیم با شماره رستوران تماس بگیرید.
              </p>

              <div className="flex flex-col gap-4 pt-2">
                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-secondary mt-0.5 text-[22px]"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <div>
                    <p className="font-label text-label-sm text-outline">
                      شماره تماس (نمونه)
                    </p>
                    <p
                      className="font-headline text-title-lg text-on-surface tabular-nums"
                      dir="ltr"
                    >
                      {CONTACT_INFO.phoneLatin}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-secondary mt-0.5 text-[22px]"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <div>
                    <p className="font-label text-label-sm text-outline">
                      آدرس رستوران (نمونه و قابل ویرایش)
                    </p>
                    <p className="font-body text-body-md text-on-surface">
                      {CONTACT_INFO.addressFull}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-secondary mt-0.5 text-[22px]"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <div>
                    <p className="font-label text-label-sm text-outline">
                      ساعات کاری (نمونه)
                    </p>
                    <p className="font-body text-body-md text-on-surface">
                      {CONTACT_INFO.hoursFull}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 shadow-lg shadow-primary/30 transition-opacity duration-state-change"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                call
              </span>
              <span>تماس مستقیم برای سفارش</span>
            </a>
          </div>

          <div className="lg:col-span-6">
            <ContactMapCard description="این بخش برای نمایش نقشه واقعی رستوران پس از ثبت موقعیت مکانی دقیق آماده شده است." />
          </div>
        </div>
      </section>

      <ProductModal
        item={modalItem}
        onClose={() => setModalItem(null)}
        onOpenFullPage={(detailKey) =>
          onNavigate('product', { productId: detailKey })
        }
      />
    </>
  );
}
