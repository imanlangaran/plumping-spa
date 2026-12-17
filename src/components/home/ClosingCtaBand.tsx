import { Mail, PhoneCall } from 'lucide-react';
import { siteConfig } from '../../config/site';

export function ClosingCtaBand() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <div className="rounded-xl bg-primary text-on-primary p-6 md:p-10 flex flex-wrap items-center justify-between gap-5">
          <div className="max-w-[56ch]">
            <h2 className="text-xl md:text-2xl font-extrabold mb-2">
              نیاز به مشاوره یا اعزام فوری تکنسین دارید؟
            </h2>
            <p className="text-sm sm:text-base text-on-hero-muted">
              همین حالا تماس بگیرید تا وضعیت را بررسی کنیم و نزدیک‌ترین کارشناس را بفرستیم.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-accent hover:bg-accent-hover text-on-accent text-sm font-bold whitespace-nowrap transition-colors"
            >
              <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>تماس فوری</span>
              <span className="bidi-ltr" dir="ltr">
                {siteConfig.phoneDisplay}
              </span>
            </a>

            <a
              href={siteConfig.emailHref}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-primary-deep hover:bg-primary-hover text-on-primary border border-border-dark text-sm font-semibold transition-colors"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>ارسال ایمیل</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
