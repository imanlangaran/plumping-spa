import { Mail, PhoneCall } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { ServiceAreaFinder } from './ServiceAreaFinder';
import { WaterRipplePortrait } from './WaterRipplePortrait';

export function HeroSection() {
  return (
    <section className="bg-primary text-on-primary py-10 md:py-16">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-8 lg:gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 bg-primary-deep text-on-hero-muted px-3.5 py-1.5 rounded-full text-xs font-semibold border border-border-dark mb-4">
            {siteConfig.hours}
          </span>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-snug mb-4">
            {siteConfig.tagline}
          </h1>

          <p className="text-on-hero-muted text-base leading-relaxed max-w-[58ch] mb-6">
            از نشت ناگهانی لوله تا تعمیر آبگرمکن و باز کردن گرفتگی فاضلاب؛ تکنسین‌های مجاز ما پیش از شروع کار برآورد شفاف هزینه را اعلام می‌کنند و محل کار را کاملاً تمیز تحویل می‌دهند.
          </p>

          <div className="flex flex-wrap gap-3 mb-7">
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
              <span className="bidi-ltr text-xs sm:text-sm" dir="ltr">
                {siteConfig.email}
              </span>
            </a>
          </div>

          <ServiceAreaFinder />
        </div>

        <WaterRipplePortrait />
      </div>
    </section>
  );
}
