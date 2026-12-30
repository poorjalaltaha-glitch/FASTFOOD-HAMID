import { useEffect } from 'react';
import { CONTACT_INFO, type ProductItem } from '../data/hamidData';
import { SafeImage } from './SafeImage';

interface ProductModalProps {
  item: ProductItem | null;
  onClose: () => void;
  onOpenFullPage: (detailKey: string) => void;
}

export function ProductModal({
  item,
  onClose,
  onOpenFullPage,
}: ProductModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
    >
      <div
        className="fixed inset-0 bg-deep-black/85 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 bg-surface-container text-on-surface border border-outline-variant rounded-xl overflow-hidden max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl">
        <div className="relative aspect-[16/9] bg-surface-container-high">
          <SafeImage
            src={item.image}
            alt={item.homeTitle ?? item.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن جزئیات"
            className="absolute top-4 left-4 w-10 h-10 rounded-full bg-deep-black/80 text-on-surface border border-outline-variant flex items-center justify-center hover:text-secondary transition-colors"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="modal-product-title"
              className="font-headline text-headline-md text-on-surface"
            >
              {item.homeTitle ?? item.title}
            </h2>
            <span className="font-headline text-title-lg text-secondary tabular-nums">
              {item.price} (قیمت نمونه)
            </span>
          </div>

          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {item.description}
          </p>

          <div className="bg-surface-container-high border border-outline-variant rounded-lg p-4 flex flex-col gap-2">
            <p className="font-label text-label-lg text-secondary">
              مواد تشکیل‌دهنده:
            </p>
            <p className="font-body text-body-md text-on-surface">
              {item.detailIngredients}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-surface-container-low border border-outline-variant rounded-lg p-3">
              <p className="font-label text-label-sm text-outline">
                زمان آماده‌سازی نمونه
              </p>
              <p className="font-headline text-title-md text-on-surface">
                {item.prepTime}
              </p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded-lg p-3">
              <p className="font-label text-label-sm text-outline">اطلاعات سرو</p>
              <p className="font-headline text-title-md text-on-surface">
                {item.servingInfo}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline-variant">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenFullPage(item.detailKey);
              }}
              className="font-label text-label-lg text-secondary hover:underline"
            >
              مشاهده صفحه کامل محصول
            </button>
            <div className="flex items-center gap-3 mr-auto">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-md bg-surface-container-high text-on-surface font-label text-label-lg hover:bg-surface-container-highest transition-colors"
              >
                بستن
              </button>
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  call
                </span>
                <span>تماس برای سفارش</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
