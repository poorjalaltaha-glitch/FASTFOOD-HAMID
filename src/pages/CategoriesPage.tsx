import { CATEGORIES, type FoodCategory, type RoutePage } from '../data/hamidData';
import { SafeImage } from '../components/SafeImage';

interface CategoriesPageProps {
  onNavigate: (
    page: RoutePage,
    options?: { category?: FoodCategory; productId?: string }
  ) => void;
}

export function CategoriesPage({ onNavigate }: CategoriesPageProps) {
  return (
    <>
      {/* Page Header */}
      <section className="border-b border-outline-variant bg-surface-container-low py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-4 animate-fade-up">
          <span className="self-start px-3.5 py-1 rounded-full bg-secondary/15 text-secondary border border-secondary/30 font-label text-label-sm">
            کشف طعم‌های فست‌فود حمید
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
            دسته‌بندی غذاها
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
            از پیتزاهای کش‌دار و برگرهای ذغالی تا سوخاری ترد و فلافل لبنانی اصیل؛ دسته‌بندی دلخواه خود را انتخاب کنید.
          </p>
        </div>
      </section>

      {/* 6 Large Visual Category Cards */}
      <section className="py-12 lg:py-14 max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {CATEGORIES.map((cat) => (
            <article
              key={cat.id}
              className="group bg-surface-container border border-outline-variant rounded-xl overflow-hidden flex flex-col justify-between hover:border-secondary transition-colors duration-state-change h-full"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-surface-container-high">
                <SafeImage
                  src={cat.image}
                  alt={cat.title}
                  fallbackIcon={cat.icon}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-black/75 via-transparent to-transparent pointer-events-none" />
                {cat.badge && (
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-secondary text-on-secondary font-label text-label-sm">
                    {cat.badge}
                  </span>
                )}
              </div>

              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    {cat.title}
                  </h2>
                  <span
                    className="material-symbols-outlined text-secondary text-[24px]"
                    aria-hidden="true"
                  >
                    {cat.icon}
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {cat.description}
                </p>
              </div>

              <footer className="p-6 pt-0">
                <button
                  type="button"
                  onClick={() => onNavigate('menu', { category: cat.id })}
                  className="inline-flex items-center justify-between w-full min-h-[48px] px-5 py-3 rounded-md bg-surface-container-high text-on-surface border border-outline-variant group-hover:border-secondary font-label text-label-lg transition-colors duration-state-change"
                >
                  <span>مشاهده غذاهای این دسته</span>
                  <span
                    className="material-symbols-outlined text-secondary text-[20px]"
                    aria-hidden="true"
                  >
                    arrow_back
                  </span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
