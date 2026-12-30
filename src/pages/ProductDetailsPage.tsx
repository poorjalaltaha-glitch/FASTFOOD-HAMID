import { useEffect, useState } from 'react';
import {
  BRAND_IMAGES,
  CONTACT_INFO,
  MENU_ITEMS,
  type FoodCategory,
  type RoutePage,
} from '../data/hamidData';
import { SafeImage } from '../components/SafeImage';

interface ProductDetailsPageProps {
  productId: string;
  onNavigate: (
    page: RoutePage,
    options?: { category?: FoodCategory; productId?: string }
  ) => void;
}

export function ProductDetailsPage({
  productId,
  onNavigate,
}: ProductDetailsPageProps) {
  const primaryItems = MENU_ITEMS.filter((item) => item.isPrimaryForCategory);
  const currentItem =
    primaryItems.find((item) => item.detailKey === productId) ?? primaryItems[0];

  const [mainImage, setMainImage] = useState(currentItem.image);

  useEffect(() => {
    setMainImage(currentItem.image);
  }, [currentItem.detailKey, currentItem.image]);

  const galleryImages = [
    { src: currentItem.image, label: 'نمای اول غذا' },
    { src: BRAND_IMAGES.heroFeast, label: 'نمای سرو غذا' },
    { src: BRAND_IMAGES.offerCombo, label: 'نمای کمبوی غذا' },
  ];

  const relatedItems = primaryItems
    .filter((item) => item.detailKey !== currentItem.detailKey)
    .slice(0, 3);

  return (
    <>
      {/* Breadcrumb & Quick Product Switcher */}
      <section className="border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <nav
            aria-label="مسیر صفحه"
            className="flex flex-wrap items-center gap-2 font-label text-label-sm text-on-surface-variant"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-secondary transition-colors"
            >
              خانه
            </button>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_left
            </span>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="hover:text-secondary transition-colors"
            >
              منوی غذا
            </button>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_left
            </span>
            <span className="text-secondary">{currentItem.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-label text-label-sm text-outline">
              انتخاب سریع نمونه:
            </span>
            {primaryItems.map((item) => {
              const active = item.detailKey === currentItem.detailKey;
              return (
                <button
                  key={item.detailKey}
                  type="button"
                  onClick={() =>
                    onNavigate('product', { productId: item.detailKey })
                  }
                  className={`px-3 py-1 rounded-full font-label text-label-sm transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {item.category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Product Detail Layout */}
      <section className="py-10 lg:py-12 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Large Image Gallery */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="relative rounded-xl overflow-hidden border border-tertiary/30 bg-surface-container shadow-2xl shadow-primary/10">
            <SafeImage
              src={mainImage}
              alt={currentItem.title}
              className="w-full aspect-[4/3] object-cover"
            />
            <span className="absolute top-4 right-4 px-3.5 py-1 rounded-full bg-secondary text-on-secondary font-label text-label-sm">
              {currentItem.detailBadge}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {galleryImages.map((img) => {
              const isSelected = mainImage === img.src;
              return (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setMainImage(img.src)}
                  aria-label={img.label}
                  className={`rounded-lg overflow-hidden bg-surface-container transition-colors ${
                    isSelected
                      ? 'border-2 border-secondary'
                      : 'border border-outline-variant hover:border-secondary'
                  }`}
                >
                  <SafeImage
                    src={img.src}
                    alt={img.label}
                    className="w-full aspect-[4/3] object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Info & Telephone Order */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-3 border-b border-outline-variant pb-6">
            <span className="self-start px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant font-label text-label-sm text-secondary">
              دسته‌بندی: {currentItem.category}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-headline-lg text-on-surface">
              {currentItem.title}
            </h1>
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-headline text-headline-md text-secondary tabular-nums">
                {currentItem.price}
              </span>
              <span className="font-label text-label-sm text-outline">
                (قیمت نمونه و قابل ویرایش)
              </span>
            </div>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              {currentItem.description}
            </p>
          </div>

          {/* Ingredients */}
          <div className="bg-surface-container border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-secondary text-[22px]"
                aria-hidden="true"
              >
                grocery
              </span>
              <h2 className="font-headline text-title-lg text-on-surface">
                مواد تشکیل‌دهنده
              </h2>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              {currentItem.detailIngredients}
            </p>
          </div>

          {/* Additional Product Info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-surface-container border border-outline-variant rounded-lg p-4">
              <p className="font-label text-label-sm text-outline mb-1">
                زمان آماده‌سازی نمونه
              </p>
              <p className="font-headline text-title-md text-on-surface">
                {currentItem.prepTime}
              </p>
            </div>
            <div className="bg-surface-container border border-outline-variant rounded-lg p-4">
              <p className="font-label text-label-sm text-outline mb-1">
                سایز / وزن نمونه
              </p>
              <p className="font-headline text-title-md text-on-surface">
                {currentItem.size}
              </p>
            </div>
            <div className="bg-surface-container border border-outline-variant rounded-lg p-4">
              <p className="font-label text-label-sm text-outline mb-1">
                نحوه سفارش
              </p>
              <p className="font-headline text-title-md text-secondary">
                تماس تلفنی
              </p>
            </div>
          </div>

          {/* Prominent Telephone Order CTA */}
          <div className="bg-surface-container-high border border-tertiary/40 rounded-xl p-6 flex flex-col gap-4">
            <div>
              <p className="font-headline text-title-lg text-on-surface">
                سفارش تلفنی مستقیم
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                برای سفارش این غذا همین حالا تماس بگیرید (شماره نمونه:{' '}
                {CONTACT_INFO.phonePersian})
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 shadow-lg shadow-primary/30 transition-opacity"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  call
                </span>
                <span>تماس برای سفارش</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-md bg-surface-container text-on-surface border border-outline-variant hover:border-secondary font-label text-label-lg transition-colors"
              >
                <span>بازگشت به منوی کامل</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Related Food Recommendations */}
      <section className="py-12 lg:py-14 bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="font-headline text-headline-md lg:text-headline-lg text-on-surface mb-8">
            غذاهای پیشنهادی در کنار این انتخاب
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedItems.map((rel) => (
              <article
                key={rel.detailKey}
                className="group bg-surface-container border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between hover:border-tertiary transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-surface-container-high">
                  <SafeImage
                    src={rel.image}
                    alt={rel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                  />
                </div>
                <div className="p-5 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-headline text-title-lg text-on-surface">
                      {rel.title}
                    </h3>
                    <span className="font-headline text-title-md text-secondary tabular-nums whitespace-nowrap">
                      {rel.price}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('product', { productId: rel.detailKey })
                    }
                    className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-md bg-surface-container-high text-on-surface border border-outline-variant hover:border-secondary font-label text-label-lg transition-colors"
                  >
                    مشاهده جزئیات
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
