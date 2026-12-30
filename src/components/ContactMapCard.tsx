interface ContactMapCardProps {
  description?: string;
}

export function ContactMapCard({
  description = 'این محدوده برای نمایش نقشه تعاملی و مسیریابی مستقیم به آدرس واقعی رستوران در نظر گرفته شده است.',
}: ContactMapCardProps) {
  return (
    <div className="bg-surface-container border border-outline-variant rounded-xl p-8 flex flex-col justify-between gap-4 h-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-headline text-headline-md text-on-surface">
          موقعیت روی نقشه (نمونه)
        </h3>
        <span className="font-label text-label-sm text-secondary">
          قابل اتصال به نقشه گوگل
        </span>
      </div>
      <div className="flex-1 min-h-[240px] rounded-lg bg-surface-container-high border border-outline-variant flex flex-col items-center justify-center gap-3 p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary flex items-center justify-center text-primary">
          <span
            className="material-symbols-outlined material-icon-filled text-[32px]"
            aria-hidden="true"
          >
            location_on
          </span>
        </div>
        <p className="font-headline text-title-lg text-on-surface">فست‌فود حمید</p>
        <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
          {description}
        </p>
      </div>
    </div>
  );
}
