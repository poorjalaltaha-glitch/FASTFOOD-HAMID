import { useEffect, useState } from 'react';
import {
  BRAND_IMAGES,
  CONTACT_INFO,
  FILTER_OPTIONS,
  MENU_ITEMS,
  toPersianDigits,
  type FoodCategory,
  type RoutePage,
} from '../data/hamidData';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';
import { PromoComboBanner } from '../components/PromoComboBanner';

interface MenuPageProps {
  initialCategory?: FoodCategory;
  onNavigate: (
    page: RoutePage,
    options?: { category?: FoodCategory; productId?: string }
  ) => void;
}

export function MenuPage({
  initialCategory = 'همه',
  onNavigate,
}: MenuPageProps) {
  const [activeCategory, setActiveCategory] =
    useState<FoodCategory>(initialCategory);

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const filteredItems =
    activeCategory === 'همه'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4 animate-fade-up">
            <span className="self-start px-3.5 py-1 rounded-full bg-secondary/15 text-secondary border border-secondary/30 font-label text-label-sm">
              فهرست کامل غذاها (محتوای نمونه)
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              منوی غذاهای فست‌فود حمید
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
              فست‌فود حمید؛ طعم خوشمزه‌ای که فراموش نمی‌کنی! دسته‌بندی مورد علاقه خود را انتخاب کنید و برای سفارش مستقیم تلفنی تماس بگیرید.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 shadow-lg shadow-primary/30 transition-opacity"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  call
                </span>
                <span>تماس برای سفارش فوری</span>
              </a>
              <a
                href="#menu-catalog"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('menu-catalog')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-md bg-surface-container-high text-on-surface border border-outline-variant hover:border-secondary font-label text-label-lg transition-colors"
              >
                <span>مرور دسته‌بندی‌ها</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-tertiary/30 bg-surface-container shadow-2xl shadow-primary/10">
              <SafeImage
                src={BRAND_IMAGES.heroFeast}
                alt="منوی غذاهای فست‌فود حمید"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Navigation & Visual Filter */}
      <section id="menu-catalog" className="py-12 lg:py-14 max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-headline text-headline-lg text-on-surface mb-2">
              فیلتر بر اساس دسته‌بندی
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              تمامی قیمت‌ها و توضیحات به‌صورت نمونه درج شده‌اند و به‌سادگی قابل ویرایش هستند.
            </p>
          </div>
          <span className="font-label text-label-lg text-secondary tabular-nums whitespace-nowrap">
            نمایش {toPersianDigits(filteredItems.length)} غذا
          </span>
        </div>

        {/* 6 Categories Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-2.5 mb-10"
          role="tablist"
          aria-label="فیلتر دسته‌بندی منو"
        >
          {FILTER_OPTIONS.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full font-label text-label-lg transition-colors duration-state-change whitespace-nowrap ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {cat === 'همه' ? 'همه غذاها' : cat}
              </button>
            );
          })}
        </div>

        {/* Product Listing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredItems.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              variant="menu"
              onViewDetails={(selected) =>
                onNavigate('product', { productId: selected.detailKey })
              }
            />
          ))}
        </div>
      </section>

      {/* Promotional Food Section */}
      <section className="py-12 lg:py-14 bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <PromoComboBanner variant="menu" />
        </div>
      </section>

      {/* Final Telephone CTA */}
      <section className="py-12 lg:py-14 max-w-4xl mx-auto px-4 md:px-8 text-center">
        <div className="bg-surface-container border border-outline-variant rounded-xl p-8 md:p-10 flex flex-col items-center gap-4">
          <h2 className="font-headline text-headline-lg text-on-surface">
            سفارش خود را انتخاب کردید؟
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            در فست‌فود حمید سفارش‌ها به‌صورت مستقیم و تلفنی ثبت می‌شوند تا غذا داغ و بدون معطلی آماده شود.
          </p>
          <a
            href={CONTACT_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-8 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 shadow-lg shadow-primary/30 transition-opacity"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              call
            </span>
            <span>تماس مستقیم: {CONTACT_INFO.phonePersian} (نمونه)</span>
          </a>
        </div>
      </section>
    </>
  );
}
