import { useState } from 'react';
import { CONTACT_INFO } from '../data/hamidData';
import { ContactMapCard } from '../components/ContactMapCard';

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.phoneLatin);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Contact Hero */}
      <section className="border-b border-outline-variant bg-surface-container-low py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-4 animate-fade-up">
          <span className="self-start px-3.5 py-1 rounded-full bg-secondary/15 text-secondary border border-secondary/30 font-label text-label-sm">
            اطلاعات تماس نمونه و قابل ویرایش
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
            تماس با فست‌فود حمید
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
            روش اصلی ثبت سفارش در فست‌فود حمید تماس تلفنی است. برای سفارش سریع یا دریافت راهنمایی، مستقیماً تماس بگیرید.
          </p>
        </div>
      </section>

      {/* 3 Contact Cards: Phone, Address, Hours */}
      <section className="py-12 lg:py-14 max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* Telephone Card */}
          <article className="bg-surface-container border border-tertiary/40 rounded-xl p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-3">
              <div className="w-12 h-12 rounded-lg bg-primary/15 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  call
                </span>
              </div>
              <h2 className="font-headline text-title-lg text-on-surface">
                شماره تماس سفارش (نمونه)
              </h2>
              <div className="flex items-center justify-between gap-2">
                <p
                  className="font-headline text-headline-md text-secondary tabular-nums"
                  dir="ltr"
                >
                  {CONTACT_INFO.phoneLatin}
                </p>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="کپی شماره تماس"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-surface-container-high border border-outline-variant hover:border-secondary font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  <span>{copied ? 'کپی شد' : 'کپی'}</span>
                </button>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                این شماره به‌صورت نمونه قرار گرفته و پس از دریافت شماره اصلی رستوران جایگزین می‌شود.
              </p>
            </div>
            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 shadow-lg shadow-primary/30 transition-opacity"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                call
              </span>
              <span>تماس مستقیم</span>
            </a>
          </article>

          {/* Address Card */}
          <article className="bg-surface-container border border-outline-variant rounded-xl p-6 flex flex-col gap-3">
            <div className="w-12 h-12 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                location_on
              </span>
            </div>
            <h2 className="font-headline text-title-lg text-on-surface">
              آدرس رستوران (نمونه)
            </h2>
            <p className="font-body text-body-lg text-on-surface">
              {CONTACT_INFO.addressFull}
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              آدرس بالا موقتی است و با نشانی دقیق رستوران فست‌فود حمید جایگزین می‌گردد.
            </p>
          </article>

          {/* Business Hours Card */}
          <article className="bg-surface-container border border-outline-variant rounded-xl p-6 flex flex-col gap-3">
            <div className="w-12 h-12 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                schedule
              </span>
            </div>
            <h2 className="font-headline text-title-lg text-on-surface">
              ساعات کاری (نمونه)
            </h2>
            <p className="font-headline text-title-lg text-secondary tabular-nums">
              {CONTACT_INFO.hoursShort}
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              پاسخگویی تلفنی و آماده‌سازی سفارش‌ها در ساعات کاری نمونه انجام می‌شود.
            </p>
          </article>
        </div>

        {/* Location & Map Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7">
            <ContactMapCard />
          </div>

          <div className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-xl p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <h2 className="font-headline text-headline-md text-on-surface">
                راهنمای سفارش تلفنی
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                ۱. غذای مورد نظر خود را از صفحه منو انتخاب کنید.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                ۲. روی دکمه تماس تلفنی کلیک کنید تا شماره رستوران شماره‌گیری شود.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                ۳. سفارش شما بلافاصله آماده و با پیک گرم ارسال می‌شود.
              </p>
            </div>

            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 shadow-lg shadow-primary/30 transition-opacity"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                call
              </span>
              <span>تماس برای ثبت سفارش</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
