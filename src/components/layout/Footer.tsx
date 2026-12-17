import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/site';

export function Footer() {
  return (
    <footer className="bg-primary-deep text-on-primary py-10 text-sm">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <strong className="block text-base font-bold">
            {siteConfig.businessName} (نسخه نمایشی)
          </strong>
          <p className="text-on-hero-muted">{siteConfig.addressPlaceholder}</p>
          <p className="text-on-hero-muted">{siteConfig.licenseLabel}</p>
        </div>

        <div className="space-y-2">
          <strong className="block text-base font-bold">راه‌های ارتباطی نمونه</strong>
          <p className="text-on-hero-muted">
            تلفن:{' '}
            <a href={siteConfig.phoneHref} className="underline hover:text-on-primary">
              <span className="bidi-ltr" dir="ltr">
                {siteConfig.phoneDisplay}
              </span>
            </a>
          </p>
          <p className="text-on-hero-muted">
            ایمیل:{' '}
            <a href={siteConfig.emailHref} className="underline hover:text-on-primary">
              <span className="bidi-ltr" dir="ltr">
                {siteConfig.email}
              </span>
            </a>
          </p>
          <p className="text-on-hero-muted text-xs">{siteConfig.hours}</p>
        </div>

        <div className="space-y-2">
          <strong className="block text-base font-bold">مسیرهای سریع</strong>
          <ul className="space-y-1.5 text-on-hero-muted">
            <li>
              <Link to="/services/emergency-leak" className="underline hover:text-on-primary">
                رفع ترکیدگی و نشت اضطراری
              </Link>
            </li>
            <li>
              <Link to="/areas/hawthorne-se" className="underline hover:text-on-primary">
                محدوده هاوثورن و جنوب‌شرق
              </Link>
            </li>
            <li>
              <Link to="/" className="underline hover:text-on-primary">
                صفحه اصلی
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-4 md:px-8 mt-8 pt-6 border-t border-border-dark text-xs text-on-hero-muted text-center">
        {siteConfig.demoNotice}
      </div>
    </footer>
  );
}
