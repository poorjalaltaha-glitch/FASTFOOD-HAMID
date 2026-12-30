import { CONTACT_INFO, type ProductItem } from '../data/hamidData';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  item: ProductItem;
  variant?: 'home' | 'menu';
  onViewDetails: (item: ProductItem) => void;
}

export function ProductCard({
  item,
  variant = 'menu',
  onViewDetails,
}: ProductCardProps) {
  const displayTitle = variant === 'home' && item.homeTitle ? item.homeTitle : item.title;
  const badgeClasses =
    variant === 'home' && item.badgeVariant === 'primary'
      ? 'bg-primary text-on-primary'
      : 'bg-secondary text-on-secondary';

  return (
    <article className="group bg-surface-container border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between hover:border-tertiary transition-colors duration-state-change h-full">
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-container-high">
        <SafeImage
          src={item.image}
          alt={displayTitle}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
        />
        {item.badge && (
          <span
            className={`absolute top-3 right-3 px-3 py-1 rounded-full font-label text-label-sm ${badgeClasses}`}
          >
            {item.badge}
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col gap-3 flex-1">
        <header className="flex items-start justify-between gap-2">
          <h3 className="font-headline text-title-lg text-on-surface">
            {displayTitle}
          </h3>
          <span className="font-headline text-title-md text-secondary tabular-nums whitespace-nowrap shrink-0">
            {item.price}
          </span>
        </header>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {item.shortDesc}
        </p>
        <p className="font-label text-label-sm text-outline">{item.ingredients}</p>
      </div>

      <footer className="p-5 pt-0 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onViewDetails(item)}
          className="inline-flex items-center justify-center min-h-[44px] px-3 py-2 rounded-md bg-surface-container-high text-on-surface border border-outline-variant hover:border-secondary font-label text-label-lg transition-colors duration-state-change whitespace-nowrap"
        >
          {variant === 'home' ? 'مشاهده جزئیات' : 'جزئیات غذا'}
        </button>
        <a
          href={CONTACT_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-md bg-primary text-on-primary hover:opacity-90 font-label text-label-lg transition-opacity duration-state-change whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            call
          </span>
          <span>سفارش تلفنی</span>
        </a>
      </footer>
    </article>
  );
}
