export type RoutePage =
  | 'home'
  | 'menu'
  | 'categories'
  | 'product'
  | 'about'
  | 'contact'
  | 'faq';

export type FoodCategory =
  | 'همه'
  | 'پیتزا'
  | 'برگر'
  | 'سوخاری'
  | 'پیش‌غذا'
  | 'ساندویچ'
  | 'فلافل لبنانی';

export interface CategoryInfo {
  id: Exclude<FoodCategory, 'همه'>;
  title: string;
  icon: string;
  badge?: string;
  description: string;
  image: string;
}

export interface ProductItem {
  id: string;
  detailKey: string;
  category: Exclude<FoodCategory, 'همه'>;
  title: string;
  homeTitle?: string;
  price: string;
  badge?: string;
  badgeVariant?: 'primary' | 'secondary';
  detailBadge: string;
  description: string;
  shortDesc: string;
  ingredients: string;
  detailIngredients: string;
  prepTime: string;
  size: string;
  servingInfo: string;
  image: string;
  featuredOnHome?: boolean;
  isPrimaryForCategory?: boolean;
}

export interface ValueItem {
  icon: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  stars: number;
}

export interface FaqItem {
  id: string;
  icon: string;
  question: string;
  answer: string;
  homeAnswer?: string;
  homeQuestion?: string;
  featuredOnHome?: boolean;
}

export const BRAND_IMAGES = {
  heroFeast:
    'https://lh3.googleusercontent.com/aida/ALJJyrDOSo9CULJpansHycubJj6pyyNqrHKtCN6jdk8OhmxipJLlpHYfJot5djTSuZEgOY05IKPKgEWYYS3cwBnGXBnwUcceJFtxWBr4hrxBpQu33kYfVnJTWYpuj3rcLIEWaQaY39GKQXk3U-ZEN_p35Y5SJjSVIZoc4j_ohax2P2ADsGLZjK95fvMjoBOPpnFU3JwEKv9orPk9jsGEnUW-MQdiXbl91zzDYQgPJbKHu34cIvAUhw',
  catPizza:
    'https://lh3.googleusercontent.com/aida/ALJJyrDekofMeUiDQciv_7Zf3LCA2x5XuT0OEEZsAzak-Oe0rDsS9Q69DnBqmm1AeYHOdH-60pP0SEhLKstSP-q4THnJhCCRPFsTad_O93HqeomaO1tbyGaXnfvJEuTDBTeR1wK0v41DIFyYCs5NDk10hUlDi_eMvpa5NAY4pTXqB2FHkwPCZyF96r1uaXeBsDrh8RkZA4Zxi23hYoruDZs_5grydfTbKqyCYEpkR8p9stLYA44O',
  catBurger:
    'https://lh3.googleusercontent.com/aida/ALJJyrCNScXaiDRlWp6PSYK3Uuz9LC5X-UFnsnmEYxQ7B7KHAFUFZYLSjehkrEcLIgRKo3AndNRwarclSdTo8tzJv-Xg8ctfFkvO5ivoIsIGNNbFkaBUmekmVDBgQFP8AEtvssaNjKstzO3VQy7fbkD75nTdEPfCJMC6wQ5VNEQLwUxMUiPl-A-isD7K9Arc32x37ETTGTwVU6kvAeiWiMREQYot0xFskbDOMb5MlbkCb9sG9_Hm',
  catFried:
    'https://lh3.googleusercontent.com/aida/ALJJyrACtalQTIUWB3lz2aI6A6ucrCRaS3xn0ko1gQnh4UruOjFdmHfeU0sBkDxH9F1XsMwayxarQvujXdG1CfeSp7Z_yxELh1I6jf6DBG1SLHiV1-Q9QVyZ0P1KMMiBIDszl1fE_nt6mVHuSkB1EgJmqmQMYFg9YIwfgrOTRBAmxxMmJfWRWyAGUvdyds0u7EL3Khh8nL61fLMxukT6eoI_oAc6y3HrD9tIO8fugRr9C-tx_AUY',
  catAppetizer:
    'https://lh3.googleusercontent.com/aida/ALJJyrBahprOLOyaJ3a_yGBe-0qeK89qUBQwRzWlecxlKjeXIjsdVHPMyrrPyZQ7B5Zcy3LaP6S36VcHA6SVPER4yM3VmLo50HnXtOofjunoHitaDZ3ZkO23WnaY88kbzy_vym6s_5mBtFt2N9wXZ97ZjaayRO1KhGSaAhUcEBNFKvj4cC5oYVzI_1iP_sEyg65X0OQymZxI6-5_9zy1ueqXh7Z8-P8OJgc8gLoDgguY8i3fmuPLq6HD-w',
  catSandwich:
    'https://lh3.googleusercontent.com/aida/ALJJyrDGi9Nwg2yslP24HaRotG4pmswYZqpqu9vYpyJxZpnsQHgbPqO5i2CUDMTJVJs_4h_SuuMz0XsXinVmtP9uej6B2pNrM8qHlsuhHSj31yWDYCqcL-BF63hm3hrLpr4ex-ywTI9HfGeOVWqtDRr96LdEu2P3i_nxaOL9UQHHC1dlZSBT24EXLWNZmJAkIOxWgxEeUaz6K_Uj4mpljjX24uXmyAb9AVE8G0pkCVQB9OMGtkMRxNzB',
  catFalafel:
    'https://lh3.googleusercontent.com/aida/ALJJyrBx-a4Q29z7L5OIgK-NVsiVDHRRqWz4_OB-ySK-3PS0bp8cY3lUpiIoX6dWUa8HEEfyIXSOBv_5IzBmT1FRrXFPcLY73I2NJkCYmnzE1elservd1UYeq3zLEGmGWeMj8LONjxLgNJrxlZCyUyTsyMkn4HEuNaI5XztY9Nnhpr_54oIczePRvakXqosB6xb2HWmmClTdfSv5rYYCFyNISbFjwqU9OGUfu1p2DOGGXDLp51vlnuU',
  offerCombo:
    'https://lh3.googleusercontent.com/aida/ALJJyrBtWEOGkU79cRiNCLwhINcbH9KRzycZiZIH37rHN3RYFMM3GzHpQ1CMfYmVrqRw96Ysp_V65atx6v0aWjDSttAXeQOifIeJtiiuiPJMKgvFW8qqQQqGbs7M-xxkR8ayq0Z_LBG3uagjIYNzD90KvnghpT1tm7u04thh3e29dNZCE-BhC-eDMb4eUYG6dG5mt90kVdQfOZe3sEFnWeHqB1SypZ1tJHt0IuoHH9_7wYAQun4kGCs',
} as const;

export const CONTACT_INFO = {
  phoneHref: 'tel:02100000000',
  phoneLatin: '021-00000000',
  phonePersian: '۰۲۱-۰۰۰۰۰۰۰۰',
  addressShort: 'تهران، خیابان نمونه، پلاک ۱۲۳',
  addressFull: 'تهران، خیابان نمونه، نبش کوچه فست‌فود، پلاک ۱۲۳',
  hoursShort: 'همه‌روزه ۱۱:۳۰ تا ۲۴:۰۰',
  hoursFull: 'همه‌روزه از ۱۱:۳۰ تا ۲۴:۰۰',
};

export const FILTER_OPTIONS: FoodCategory[] = [
  'همه',
  'پیتزا',
  'برگر',
  'سوخاری',
  'پیش‌غذا',
  'ساندویچ',
  'فلافل لبنانی',
];

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'پیتزا',
    title: 'پیتزا',
    icon: 'local_pizza',
    badge: 'پرفروش',
    description:
      'پیتزاهای دست‌ساز با خمیر تازه، پنیر موزارلای کش‌دار و سس مخصوص سرآشپز (توضیحات نمونه).',
    image: BRAND_IMAGES.catPizza,
  },
  {
    id: 'برگر',
    title: 'برگر',
    icon: 'lunch_dining',
    badge: 'ذغالی دست‌ساز',
    description:
      'برگرهای آبدار گریل‌شده روی ذغال با پنیر چدار، نان بریوش تازه و سس دودی اختصاصی.',
    image: BRAND_IMAGES.catBurger,
  },
  {
    id: 'سوخاری',
    title: 'سوخاری',
    icon: 'kebab_dining',
    description:
      'مرغ سوخاری ترد و طلایی شامل بال و کتف، فیله استریپس و تکه‌های مرغ ادویه‌دار.',
    image: BRAND_IMAGES.catFried,
  },
  {
    id: 'پیش‌غذا',
    title: 'پیش‌غذا',
    icon: 'tapas',
    description:
      'سیب‌زمینی سرخ‌کرده ویژه با دیپ پنیر، نان سیر و سالادهای تازه برای تکمیل وعده شما.',
    image: BRAND_IMAGES.catAppetizer,
  },
  {
    id: 'ساندویچ',
    title: 'ساندویچ',
    icon: 'bakery_dining',
    description:
      'انواع هات‌داگ تنوری، ساندویچ‌های ویژه سرآشپز و باگت‌های پرملات گرم و تازه.',
    image: BRAND_IMAGES.catSandwich,
  },
  {
    id: 'فلافل لبنانی',
    title: 'فلافل لبنانی',
    icon: 'ramen_dining',
    badge: 'اصیل لبنانی',
    description:
      'فلافل ترد و معطر لبنانی با نخود و سبزیجات تازه و سس کنجدی تاهینی اصیل.',
    image: BRAND_IMAGES.catFalafel,
  },
];

export const MENU_ITEMS: ProductItem[] = [
  {
    id: 'pizza-special',
    detailKey: 'pizza-special',
    category: 'پیتزا',
    title: 'پیتزا مخصوص حمید',
    homeTitle: 'انواع پیتزا (مخصوص حمید)',
    price: '۳۴۵,۰۰۰ تومان',
    badge: 'پرفروش',
    badgeVariant: 'primary',
    detailBadge: 'پرفروش‌ترین',
    shortDesc: 'خمیر تازه دست‌ساز با پنیر موزارلا کش‌دار و ترکیب گوشت و قارچ.',
    description:
      'خمیر تازه دست‌ساز با پنیر موزارلای کش‌دار، سس گوجه‌فرنگی معطر و ترکیب پپرونی و ژامبون گوشت که داغ و تازه سرو می‌شود.',
    ingredients:
      'ترکیبات: پپرونی، ژامبون گوشت، قارچ، فلفل دلمه‌ای، پنیر موزارلا (نمونه)',
    detailIngredients:
      'پپرونی، ژامبون گوشت ۹۰٪، قارچ تازه، فلفل دلمه‌ای، زیتون سیاه، پنیر موزارلا، سس گوجه مخصوص',
    prepTime: '۲۰ تا ۲۵ دقیقه',
    size: 'بزرگ (مناسب ۲ نفر)',
    servingInfo: 'قطر ۳۲ سانتی‌متر (مناسب ۲ نفر)',
    image: BRAND_IMAGES.catPizza,
    featuredOnHome: true,
    isPrimaryForCategory: true,
  },
  {
    id: 'pepperoni-pizza',
    detailKey: 'pizza-special',
    category: 'پیتزا',
    title: 'پیتزا پپرونی تند',
    price: '۳۱۰,۰۰۰ تومان',
    detailBadge: 'تند و پرطرفدار',
    shortDesc: 'پپرونی دودی برش‌خورده با فلفل هالوپینو و سس گوجه‌فرنگی تند.',
    description:
      'پپرونی دودی برش‌خورده همراه با فلفل هالوپینو، پنیر موزارلای کش‌دار و سس گوجه‌فرنگی تند و معطر.',
    ingredients: 'ترکیبات: پپرونی، هالوپینو، پنیر موزارلا، سس گوجه (نمونه)',
    detailIngredients:
      'پپرونی دودی، فلفل هالوپینو، پنیر موزارلا، سس گوجه تند، آویشن تازه',
    prepTime: '۲۰ تا ۲۵ دقیقه',
    size: 'بزرگ (مناسب ۲ نفر)',
    servingInfo: 'قطر ۳۲ سانتی‌متر (مناسب ۲ نفر)',
    image: BRAND_IMAGES.catPizza,
  },
  {
    id: 'double-burger',
    detailKey: 'double-burger',
    category: 'برگر',
    title: 'دوبل چیزبرگر ذغالی',
    homeTitle: 'انواع همبرگر (دوبل ذغالی)',
    price: '۲۸۵,۰۰۰ تومان',
    badge: 'پیشنهاد سرآشپز',
    badgeVariant: 'secondary',
    detailBadge: 'پیشنهاد سرآشپز',
    shortDesc: 'دو لایه گوشت تازه گوساله گریل‌شده روی ذغال با پنیر چدار.',
    description:
      'دو لایه گوشت تازه گوساله گریل‌شده روی ذغال به همراه پنیر چدار آب‌شده و نان بریوش برشته.',
    ingredients:
      'ترکیبات: برگر دست‌ساز، پنیر چدار، پیاز کاراملی، کاهو، سس دودی (نمونه)',
    detailIngredients:
      '۲ عدد برگر ۱۵۰ گرمی، پنیر چدار، پیاز کاراملی، کاهو، گوجه، خیارشور، سس دودی حمید',
    prepTime: '۱۵ تا ۲۰ دقیقه',
    size: 'دوبل (۳۰۰ گرم گوشت)',
    servingInfo: 'همراه با سس مخصوص کنار غذا',
    image: BRAND_IMAGES.catBurger,
    featuredOnHome: true,
    isPrimaryForCategory: true,
  },
  {
    id: 'mushroom-burger',
    detailKey: 'double-burger',
    category: 'برگر',
    title: 'ماشروم برگر خامه‌ای',
    price: '۲۶۵,۰۰۰ تومان',
    detailBadge: 'خامه‌ای و آبدار',
    shortDesc: 'برگر آبدار با سس قارچ و خامه گرم در نان بریوش برشته.',
    description:
      'برگر دست‌ساز گوساله با سس قارچ و خامه گرم، پنیر گودای آب‌شده و نان بریوش تازه.',
    ingredients:
      'ترکیبات: برگر گوساله، قارچ تفت‌داده‌شده، پنیر گودا، سس خامه (نمونه)',
    detailIngredients:
      'برگر ۱۵۰ گرمی، قارچ تازه تفت‌داده‌شده، پنیر گودا، سس خامه مخصوص، نان بریوش',
    prepTime: '۱۵ تا ۲۰ دقیقه',
    size: 'تک نفره (۱۵۰ گرم گوشت)',
    servingInfo: 'سرو داغ همراه با سس مخصوص',
    image: BRAND_IMAGES.catBurger,
  },
  {
    id: 'crispy-wings',
    detailKey: 'crispy-wings',
    category: 'سوخاری',
    title: 'بال و کتف سوخاری',
    homeTitle: 'بال و کتف سوخاری',
    price: '۲۴۰,۰۰۰ تومان',
    detailBadge: 'ترد و داغ',
    shortDesc: 'تکه‌های ترد مرغ مرینیت‌شده با ادویه مخصوص و سس باربیکیو.',
    description:
      'تکه‌های بال و کتف مرینیت‌شده در ادویه مخصوص سرآشپز با روکش بسیار ترد و مغز آبدار.',
    ingredients:
      'ترکیبات: ۶ تکه بال و کتف، پودر سوخاری کریسپی، سس سیر (نمونه)',
    detailIngredients:
      '۶ تکه بال و کتف مرغ، پودر سوخاری کریسپی، سس سیر دست‌ساز، سس باربیکیو',
    prepTime: '۱۵ تا ۲۰ دقیقه',
    size: 'پرس ۶ تکه کامل',
    servingInfo: 'امکان سفارش نرمال یا تند اسپایسی',
    image: BRAND_IMAGES.catFried,
    featuredOnHome: true,
    isPrimaryForCategory: true,
  },
  {
    id: 'chicken-strips',
    detailKey: 'crispy-wings',
    category: 'سوخاری',
    title: 'فیله استریپس ۵ تکه',
    price: '۲۹۰,۰۰۰ تومان',
    detailBadge: 'کریسپی ویژه',
    shortDesc: 'فیله مرغ تازه سوخاری‌شده همراه با سالاد کلم و سیب‌زمینی.',
    description:
      '۵ تکه فیله مرغ تازه سوخاری‌شده با روکش طلایی ترد همراه با سالاد کلم، نان سیر و سس مخصوص.',
    ingredients:
      'ترکیبات: ۵ تکه فیله مرغ، نان سیر، سالاد کلم، سس مخصوص (نمونه)',
    detailIngredients:
      '۵ تکه فیله مرغ، پودر کریسپی، نان سیر، سالاد کلم تازه، سس سیر و باربیکیو',
    prepTime: '۱۵ تا ۲۰ دقیقه',
    size: 'پرس ۵ تکه کامل',
    servingInfo: 'همراه با سیب‌زمینی و سالاد کلم',
    image: BRAND_IMAGES.catFried,
  },
  {
    id: 'special-fries',
    detailKey: 'special-fries',
    category: 'پیش‌غذا',
    title: 'سیب‌زمینی سرخ‌کرده ویژه',
    homeTitle: 'سیب‌زمینی سرخ‌کرده',
    price: '۱۳۵,۰۰۰ تومان',
    detailBadge: 'پیش‌غذای محبوب',
    shortDesc: 'خلال سیب‌زمینی طلایی ترد با ادویه معطر و دیپ پنیر چدار گرم.',
    description:
      'خلال سیب‌زمینی طلایی و ترد مزه‌دارشده با ادویه معطر، سرو‌شده با دیپ پنیر چدار داغ.',
    ingredients:
      'ترکیبات: سیب‌زمینی تازه، پاپریکا، آویشن، دیپ پنیر چدار (نمونه)',
    detailIngredients:
      'سیب‌زمینی تازه، ادویه پاپریکا و آویشن، جعفری تازه، دیپ پنیر چدار',
    prepTime: '۱۰ تا ۱۵ دقیقه',
    size: 'پرس بزرگ ۲ نفره',
    servingInfo: 'پرس بزرگ مناسب پیش‌غذا',
    image: BRAND_IMAGES.catAppetizer,
    featuredOnHome: true,
    isPrimaryForCategory: true,
  },
  {
    id: 'cheese-hotdog',
    detailKey: 'cheese-hotdog',
    category: 'ساندویچ',
    title: 'هات‌داگ تنوری پنیری',
    homeTitle: 'هات‌داگ',
    price: '۱۹۵,۰۰۰ تومان',
    detailBadge: 'سرو تنوری',
    shortDesc: 'هات‌داگ تنوری ۹۰٪ گوشت با پنیر گودا و پیاز سوخاری ترد.',
    description:
      'هات‌داگ تنوری با پنیر گودای آب‌شده، پیاز سوخاری ترد و سس خردل عسلی در نان باگت تازه.',
    ingredients:
      'ترکیبات: هات‌داگ، پنیر گودا، خیارشور، پیاز سوخاری، سس خردل (نمونه)',
    detailIngredients:
      'هات‌داگ ۹۰٪ گوشت، پنیر گودا، پیاز سوخاری، خیارشور، سس خردل و کچاپ',
    prepTime: '۱۲ تا ۱۵ دقیقه',
    size: 'ساندویچ کامل',
    servingInfo: 'سرو گرم در بسته‌بندی فویل',
    image: BRAND_IMAGES.catSandwich,
    featuredOnHome: true,
    isPrimaryForCategory: true,
  },
  {
    id: 'lebanese-falafel',
    detailKey: 'lebanese-falafel',
    category: 'فلافل لبنانی',
    title: 'فلافل لبنانی ترد',
    homeTitle: 'فلافل لبنانی',
    price: '۱۲۵,۰۰۰ تومان',
    badge: 'اصیل لبنانی',
    badgeVariant: 'secondary',
    detailBadge: 'اصیل لبنانی',
    shortDesc: 'فلافل معطر لبنانی با نخود و سبزیجات تازه و سس کنجدی تاهینی.',
    description:
      'فلافل اصیل لبنانی تهیه‌شده از نخود و سبزیجات معطر تازه به همراه سس کنجدی تاهینی.',
    ingredients:
      'ترکیبات: قرص فلافل، ترشی شلغم، جعفری، گوجه، سس تاهینی (نمونه)',
    detailIngredients:
      'قرص فلافل لبنانی ترد، ترشی شلغم، جعفری، گوجه، سس تاهینی مخصوص',
    prepTime: '۱۰ تا ۱۵ دقیقه',
    size: 'ساندویچ ۵ قرصی',
    servingInfo: '۱۰۰٪ گیاهی و بسیار ترد',
    image: BRAND_IMAGES.catFalafel,
    featuredOnHome: true,
    isPrimaryForCategory: true,
  },
];

export const HOME_VALUES: ValueItem[] = [
  {
    icon: 'verified',
    title: 'مواد اولیه تازه روزانه',
    description: 'استفاده از گوشت گرم، نان تازه تنوری و سبزیجات شسته‌شده در همان روز.',
  },
  {
    icon: 'local_fire_department',
    title: 'پخت فوری و داغ',
    description:
      'آماده‌سازی هر سفارش بلافاصله پس از تماس تلفنی شما برای حفظ حداکثر طعم.',
  },
  {
    icon: 'delivery_dining',
    title: 'ارسال سریع محدوده',
    description: 'بسته‌بندی عایق حرارت و ارسال سریع با پیک اختصاصی رستوران.',
  },
  {
    icon: 'restaurant',
    title: 'سس‌های اختصاصی',
    description: 'سس‌های دست‌ساز ویژه سرآشپز که طعم هر برگر و ساندویچ را متمایز می‌کند.',
  },
];

export const ABOUT_VALUES: ValueItem[] = [
  {
    icon: 'verified',
    title: 'تازگی مواد اولیه',
    description: 'تأمین روزانه گوشت، مرغ، نان و سبزیجات برای حفظ کیفیت پایدار.',
  },
  {
    icon: 'local_fire_department',
    title: 'پخت لحظه‌ای',
    description: 'آماده‌سازی بلافاصله پس از ثبت تماس تلفنی برای سرو داغ و ترد.',
  },
  {
    icon: 'clean_hands',
    title: 'بهداشت و نظم',
    description: 'رعایت اصول بهداشتی در تمامی مراحل آماده‌سازی و بسته‌بندی.',
  },
  {
    icon: 'support_agent',
    title: 'پاسخگویی مستقیم',
    description: 'ثبت سفارش تلفنی سریع بدون پیچیدگی و پیگیری مستقیم.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    stars: 5,
    quote: '«برگر ذغالی واقعاً آبدار و خوش‌طعم بود و کاملاً داغ به دستمون رسید.»',
    author: 'امیرحسین رضایی — نظر نمونه',
  },
  {
    stars: 5,
    quote: '«فلافل لبنانی با سس تاهینی فوق‌العاده ترد بود. سفارش تلفنی خیلی سریع انجام شد.»',
    author: 'سارا محمدی — نظر نمونه',
  },
  {
    stars: 5,
    quote: '«پیتزای مخصوص پنیر عالی داشت و بسته‌بندی تمیز و مرتب بود.»',
    author: 'مهدی کریمی — نظر نمونه',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'order-method',
    icon: 'phone_in_talk',
    question: 'چطور می‌توانم از فست‌فود حمید سفارش بدهم؟',
    homeQuestion: 'نحوه ثبت سفارش چگونه است؟',
    answer:
      'کافی است غذای مورد نظر خود را از منو انتخاب کنید و با شماره تلفن رستوران تماس بگیرید. سفارش شما به‌صورت مستقیم و تلفنی ثبت و آماده می‌شود. (متن نمونه)',
    homeAnswer:
      'سفارش‌ها به‌صورت مستقیم از طریق تماس تلفنی ثبت می‌شوند تا بدون واسطه و با بالاترین سرعت آماده و ارسال شوند.',
    featuredOnHome: true,
  },
  {
    id: 'menu-items',
    icon: 'restaurant_menu',
    question: 'چه غذاهایی در منوی فست‌فود حمید وجود دارد؟',
    answer:
      'منوی ما شامل ۶ دسته‌بندی اصلی پیتزا، برگر، سوخاری، پیش‌غذا، ساندویچ و فلافل لبنانی است که می‌توانید در صفحه منوی غذا مشاهده کنید. (متن نمونه)',
  },
  {
    id: 'prices',
    icon: 'payments',
    question: 'چطور می‌توانم قیمت غذاها را مشاهده کنم؟',
    homeQuestion: 'آیا قیمت‌های نمایش‌داده‌شده نهایی هستند؟',
    answer:
      'قیمت نمونه هر غذا روی کارت محصول در صفحه منوی غذا و صفحه جزئیات غذا درج شده است و پس از دریافت لیست نهایی رستوران به‌روزرسانی می‌شود.',
    homeAnswer:
      'قیمت‌ها و اطلاعات تماس در حال حاضر به‌صورت نمونه قرار گرفته‌اند و با دریافت لیست نهایی رستوران به‌روزرسانی می‌شوند.',
    featuredOnHome: true,
  },
  {
    id: 'hours',
    icon: 'schedule',
    question: 'ساعات کاری فست‌فود حمید چیست؟',
    homeQuestion: 'ساعات کاری رستوران چه ساعتی است؟',
    answer:
      'ساعات کاری نمونه همه‌روزه از ساعت ۱۱:۳۰ ظهر تا ۲۴:۰۰ شب است و به‌راحتی قابل ویرایش خواهد بود.',
    homeAnswer:
      'همه‌روزه از ساعت ۱۱:۳۰ ظهر تا ۲۴:۰۰ شب آماده پاسخگویی و ارسال هستیم (ساعت کاری نمونه).',
    featuredOnHome: true,
  },
  {
    id: 'address',
    icon: 'location_on',
    question: 'آدرس فست‌فود حمید کجاست؟',
    answer:
      'نشانی نمونه (تهران، خیابان نمونه، پلاک ۱۲۳) در صفحه تماس با ما قرار دارد و با آدرس دقیق رستوران جایگزین می‌شود.',
  },
  {
    id: 'contact',
    icon: 'call',
    question: 'چطور می‌توانم با مجموعه تماس بگیرم؟',
    answer:
      'از طریق دکمه «سفارش تلفنی» در بالای تمام صفحات یا مراجعه به صفحه تماس با ما می‌توانید مستقیماً تماس بگیرید.',
  },
  {
    id: 'phone-available',
    icon: 'local_shipping',
    question: 'آیا امکان سفارش تلفنی وجود دارد؟',
    answer:
      'بله، سفارش تلفنی روش اصلی ثبت سفارش در فست‌فود حمید است تا غذا با بیشترین سرعت و کیفیت به دست شما برسد. (متن نمونه)',
  },
];

export function toPersianDigits(num: number | string): string {
  const digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(num).replace(/\d/g, (d) => digits[Number(d)]);
}
