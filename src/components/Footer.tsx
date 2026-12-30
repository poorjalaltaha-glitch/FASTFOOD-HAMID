import { CONTACT_INFO, type FoodCategory, type RoutePage } from '../data/hamidData';

interface FooterProps {
  onNavigate: (
    page: RoutePage,
    options?: { category?: FoodCategory; productId?: string }
  ) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-right self-start"
          >
            <span
              className="material-symbols-outlined material-icon-filled text-primary text-[24px]"
              aria-hidden="true"
            >
              local_fire_department
            </span>
            <span className="font-display text-headline-md text-on-surface">
              فست‌فود حمید
            </span>
          </button>
          <p className="font-body text-body-md text-on-surface-variant">
            فست‌فود حمید؛ طعم خوشمزه‌ای که فراموش نمی‌کنی! پیتزا، برگر، سوخاری و فلافل لبنانی.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-title-md text-on-surface">دسترسی سریع</h3>
          <nav className="flex flex-col gap-2 items-start">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-body text-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              خانه
            </button>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="font-body text-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              منوی غذا
            </button>
            <button
              type="button"
              onClick={() => onNavigate('categories')}
              className="font-body text-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              دسته‌بندی‌ها
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="font-body text-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              درباره ما
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="font-body text-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              تماس با ما
            </button>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="font-body text-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              سؤالات متداول
            </button>
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-title-md text-on-surface">دسته‌بندی غذاها</h3>
          <nav className="flex flex-col gap-2 items-start">
            <button
              type="button"
              onClick={() => onNavigate('menu', { category: 'پیتزا' })}
              className="font-body text-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              پیتزا و برگر
            </button>
            <button
              type="button"
              onClick={() => onNavigate('menu', { category: 'سوخاری' })}
              className="font-body text-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              سوخاری و پیش‌غذا
            </button>
            <button
              type="button"
              onClick={() => onNavigate('menu', { category: 'ساندویچ' })}
              className="font-body text-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              ساندویچ و هات‌داگ
            </button>
            <button
              type="button"
              onClick={() => onNavigate('menu', { category: 'فلافل لبنانی' })}
              className="font-body text-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              فلافل لبنانی
            </button>
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-title-md text-on-surface">
            تماس و شبکه‌ها (نمونه)
          </h3>
          <p className="font-body text-body-md text-on-surface-variant tabular-nums">
            تلفن نمونه: {CONTACT_INFO.phonePersian}
          </p>
          <p className="font-body text-body-md text-on-surface-variant">
            آدرس: {CONTACT_INFO.addressShort}
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {['اینستاگرام', 'تلگرام', 'واتساپ'].map((network) => (
              <button
                key={network}
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-3 py-1.5 rounded-md bg-surface-container-high border border-outline-variant font-label text-label-sm text-on-surface hover:border-secondary transition-colors"
              >
                {network}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-10 pt-6 border-t border-outline-variant/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
        <p className="font-label text-label-sm text-outline">
          © ۱۴۰۵ فست‌فود حمید — تمامی حقوق محفوظ است. قیمت‌ها و اطلاعات تماس نمونه هستند.
        </p>
        <p className="font-label text-label-sm text-secondary">
          سفارش فقط از طریق تماس تلفنی
        </p>
      </div>
    </footer>
  );
}
