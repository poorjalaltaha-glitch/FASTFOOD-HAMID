import { useCallback, useEffect, useState } from 'react';
import {
  FILTER_OPTIONS,
  type FoodCategory,
  type RoutePage,
} from './data/hamidData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';

interface RouteState {
  page: RoutePage;
  category: FoodCategory;
  productId: string;
}

const PAGE_TITLES: Record<RoutePage, string> = {
  home: 'فست‌فود حمید | طعم خوشمزه‌ای که فراموش نمی‌کنی',
  menu: 'منوی غذاهای فست‌فود حمید | فست‌فود حمید',
  categories: 'دسته‌بندی غذاها | فست‌فود حمید',
  product: 'جزئیات غذا | فست‌فود حمید',
  about: 'درباره فست‌فود حمید | فست‌فود حمید',
  contact: 'تماس با فست‌فود حمید | فست‌فود حمید',
  faq: 'سؤالات متداول | فست‌فود حمید',
};

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [pathPart, queryPart] = raw.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  const params = new URLSearchParams(queryPart || '');

  const rawCategory = params.get('category') as FoodCategory | null;
  const category: FoodCategory =
    rawCategory && FILTER_OPTIONS.includes(rawCategory) ? rawCategory : 'همه';

  const first = segments[0] || '';
  switch (first) {
    case 'menu':
      return { page: 'menu', category, productId: 'pizza-special' };
    case 'categories':
      return { page: 'categories', category: 'همه', productId: 'pizza-special' };
    case 'product':
      return {
        page: 'product',
        category: 'همه',
        productId: segments[1] || params.get('item') || 'pizza-special',
      };
    case 'about':
      return { page: 'about', category: 'همه', productId: 'pizza-special' };
    case 'contact':
      return { page: 'contact', category: 'همه', productId: 'pizza-special' };
    case 'faq':
      return { page: 'faq', category: 'همه', productId: 'pizza-special' };
    default:
      return { page: 'home', category: 'همه', productId: 'pizza-special' };
  }
}

function buildHash(
  page: RoutePage,
  options?: { category?: FoodCategory; productId?: string }
): string {
  switch (page) {
    case 'home':
      return '#/';
    case 'menu':
      if (options?.category && options.category !== 'همه') {
        return `#/menu?category=${encodeURIComponent(options.category)}`;
      }
      return '#/menu';
    case 'categories':
      return '#/categories';
    case 'product':
      return `#/product/${encodeURIComponent(
        options?.productId || 'pizza-special'
      )}`;
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
    case 'faq':
      return '#/faq';
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHash());

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[route.page];
  }, [route.page]);

  const handleNavigate = useCallback(
    (
      page: RoutePage,
      options?: { category?: string; productId?: string; anchor?: string }
    ) => {
      const validCategory: FoodCategory =
        options?.category &&
        FILTER_OPTIONS.includes(options.category as FoodCategory)
          ? (options.category as FoodCategory)
          : 'همه';

      const targetHash = buildHash(page, {
        category: validCategory,
        productId: options?.productId,
      });

      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      } else {
        setRoute({
          page,
          category: validCategory,
          productId: options?.productId || 'pizza-special',
        });
      }

      if (options?.anchor) {
        window.setTimeout(() => {
          document
            .getElementById(options.anchor!)
            ?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header currentPage={route.page} onNavigate={handleNavigate} />

      <main className="flex-1">
        {route.page === 'home' && <HomePage onNavigate={handleNavigate} />}
        {route.page === 'menu' && (
          <MenuPage
            initialCategory={route.category}
            onNavigate={handleNavigate}
          />
        )}
        {route.page === 'categories' && (
          <CategoriesPage onNavigate={handleNavigate} />
        )}
        {route.page === 'product' && (
          <ProductDetailsPage
            productId={route.productId}
            onNavigate={handleNavigate}
          />
        )}
        {route.page === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {route.page === 'contact' && <ContactPage />}
        {route.page === 'faq' && <FaqPage />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
