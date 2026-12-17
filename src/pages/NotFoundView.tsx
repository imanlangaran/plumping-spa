import { Link } from 'react-router-dom';
import { Home, Mail, PhoneCall } from 'lucide-react';
import { siteConfig } from '../config/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

interface NotFoundViewProps {
  message?: string;
}

export function NotFoundView({ message }: NotFoundViewProps) {
  useDocumentTitle(`صفحه یافت نشد | ${siteConfig.businessName}`);

  return (
    <div className="py-12 md:py-20 px-4">
      <section
        aria-labelledby="nf-title"
        className="mx-auto max-w-xl rounded-xl border border-border bg-surface-card p-6 md:p-8 text-center"
      >
        <span className="inline-block rounded-full bg-error-surface text-on-error-surface px-4 py-1.5 text-xs font-bold mb-4">
          مسیر یافت نشد (۴۰۴)
        </span>
        <h1 id="nf-title" className="text-xl md:text-3xl font-extrabold text-primary mb-3">
          این خدمت یا محله در فهرست فعلی پیدا نشد
        </h1>
        <p className="text-sm sm:text-base text-on-surface-muted mb-6">
          {message ??
            'ممکن است نشانی واردشده ناقص باشد یا منقضی شده باشد. می‌توانید به صفحه اصلی برگردید یا برای راهنمایی فوری تماس بگیرید.'}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-on-primary text-sm font-bold transition-colors"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>بازگشت به صفحه اصلی</span>
          </Link>

          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-accent hover:bg-accent-hover text-on-accent text-sm font-bold transition-colors"
          >
            <PhoneCall className="w-4 h-4" aria-hidden="true" />
            <span>تماس فوری</span>
            <span className="bidi-ltr" dir="ltr">
              {siteConfig.phoneDisplay}
            </span>
          </a>

          <a
            href={siteConfig.emailHref}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-surface-tint hover:bg-border text-on-surface text-sm font-semibold transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>ارسال ایمیل</span>
          </a>
        </div>
      </section>
    </div>
  );
}
