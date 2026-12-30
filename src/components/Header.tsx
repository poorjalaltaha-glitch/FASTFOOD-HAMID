import { useEffect, useState } from 'react';
import { CONTACT_INFO, type RoutePage } from '../data/hamidData';

interface HeaderProps {
  currentPage: RoutePage;
  onNavigate: (page: RoutePage, options?: { category?: string; productId?: string; anchor?: string }) => void;
}

const NAV_ITEMS: { page: RoutePage; label: string }[] = [
  { page: 'home', label: 'خانه' },
  { page: 'menu', label: 'منوی غذا' },
  { page: 'categories', label: 'دسته‌بندی‌ها' },
  { page: 'about', label: 'درباره ما' },
  { page: 'contact', label: 'تماس با ما' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleLinkClick = (page: RoutePage) => {
    setDrawerOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-surface/85 backdrop-blur-md border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 lg:h-20 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2.5 lg:gap-3 group text-right shrink-0"
          >
            <div className="w-9 h-9 lg:w-11 lg:h-11 rounded-md bg-primary flex items-center justify-center text-on-primary shadow-lg shadow-primary/30 group-hover:scale-105 transition-transform duration-state-change">
              <span
                className="material-symbols-outlined material-icon-filled text-[20px] lg:text-[24px]"
                aria-hidden="true"
              >
                local_fire_department
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-[22px] lg:text-headline-md text-on-surface leading-none whitespace-nowrap">
                فست‌فود حمید
              </span>
              <span className="hidden sm:inline font-label text-label-sm text-secondary whitespace-nowrap">
                HAMID FAST FOOD
              </span>
            </div>
          </button>

          <nav aria-label="منوی اصلی" className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentPage === item.page ||
                (currentPage === 'product' && item.page === 'menu');
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleLinkClick(item.page)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                    isActive
                      ? 'text-secondary'
                      : 'text-on-surface-variant hover:text-secondary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 lg:gap-3 shrink-0">
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-1.5 lg:gap-2 min-h-[40px] lg:min-h-[44px] px-3.5 lg:px-5 py-2 lg:py-2.5 rounded-md bg-primary text-on-primary font-label text-label-sm lg:text-label-lg hover:opacity-90 active:scale-95 transition-transform duration-state-change shadow-lg shadow-primary/30 whitespace-nowrap"
            >
              <span
                className="material-symbols-outlined text-[18px] lg:text-[20px]"
                aria-hidden="true"
              >
                call
              </span>
              <span className="hidden sm:inline">سفارش تلفنی</span>
              <span className="sm:hidden">سفارش</span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="باز کردن منو"
              aria-expanded={drawerOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 lg:w-11 lg:h-11 rounded-md bg-surface-container-high text-on-surface border border-outline-variant hover:border-secondary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-drawer-title"
        >
          <div
            className="fixed inset-0 bg-deep-black/80 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 bg-surface-container text-on-surface border-l border-outline-variant p-6 max-w-xs w-full min-h-screen mr-auto flex flex-col shadow-2xl">
            <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-outline-variant">
              <h2
                id="mobile-drawer-title"
                className="font-display text-headline-md text-on-surface"
              >
                فست‌فود حمید
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="بستن منو"
                className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center hover:text-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <nav className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  currentPage === item.page ||
                  (currentPage === 'product' && item.page === 'menu');
                return (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => handleLinkClick(item.page)}
                    className={`py-2 text-right font-headline text-title-md transition-colors ${
                      isActive
                        ? 'text-secondary'
                        : 'text-on-surface hover:text-secondary'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleLinkClick('faq')}
                className={`py-2 text-right font-headline text-title-md transition-colors ${
                  currentPage === 'faq'
                    ? 'text-secondary'
                    : 'text-on-surface hover:text-secondary'
                }`}
              >
                سؤالات متداول
              </button>
              <a
                href={CONTACT_INFO.phoneHref}
                className="mt-4 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  call
                </span>
                <span>تماس برای سفارش</span>
              </a>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
