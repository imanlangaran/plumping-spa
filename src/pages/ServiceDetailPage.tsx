import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, PhoneCall } from 'lucide-react';
import { siteConfig } from '../config/site';
import { getServiceBySlug } from '../data/services';
import { getAreaBySlug } from '../data/areas';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { NotFoundView } from './NotFoundView';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const service = slug ? getServiceBySlug(slug) : undefined;
  const areaSlug = searchParams.get('area');
  const selectedArea = areaSlug ? getAreaBySlug(areaSlug) : undefined;

  useDocumentTitle(
    service
      ? `${service.name} | ${siteConfig.businessName}`
      : `خدمت یافت نشد | ${siteConfig.businessName}`,
    service?.shortDescription,
  );

  if (!service) {
    return (
      <NotFoundView message="خدمت درخواستی شما در فهرست خدمات ما پیدا نشد. می‌توانید به صفحه اصلی برگردید یا مستقیماً تماس بگیرید." />
    );
  }

  return (
    <>
      <section className="bg-primary text-on-primary py-9 md:py-12">
        <div className="mx-auto max-w-[1120px] px-4 md:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 min-h-[44px] text-on-hero-muted hover:text-on-primary font-semibold text-sm mb-3"
          >
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            <span>بازگشت به صفحه اصلی</span>
          </Link>

          <h1 className="text-2xl sm:text-3xl font-extrabold mb-3">{service.name}</h1>
          <p className="text-on-hero-muted text-sm sm:text-base max-w-[65ch] mb-5">
            {service.fullDescription}
          </p>

          <div className="flex flex-wrap gap-3">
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
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-primary-deep hover:bg-primary-hover text-on-primary border border-border-dark text-sm font-semibold transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>ارسال ایمیل</span>
            </a>
          </div>

          {selectedArea && (
            <div
              role="status"
              className="mt-5 inline-block rounded-lg bg-primary-deep border border-border-dark px-4 py-2.5 text-xs sm:text-sm text-on-hero-muted"
            >
              محله انتخابی شما:{' '}
              <Link
                to={`/areas/${selectedArea.slug}`}
                className="font-bold text-accent underline"
              >
                {selectedArea.name}
              </Link>{' '}
              — این خدمت در محدوده شما فعال است ({selectedArea.arrivalWindow}).
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-[1120px] px-4 md:px-8 py-10 md:py-14 grid grid-cols-1 md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] gap-6 items-start">
        <div className="space-y-5">
          <div className="rounded-lg border border-border bg-surface-card p-6">
            <h2 className="text-lg font-bold text-primary mb-3">موارد شامل این خدمت</h2>
            <ul className="space-y-2.5 text-sm text-on-surface">
              {service.includedChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-secondary shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-border bg-surface-card p-6">
            <h2 className="text-lg font-bold text-primary mb-3">
              نشانه‌های رایج که نیاز به بررسی دارند
            </h2>
            <ul className="list-disc ps-5 space-y-2 text-sm text-on-surface-muted">
              {service.commonSymptoms.map((symptom) => (
                <li key={symptom}>{symptom}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="rounded-lg border border-border bg-surface-card p-6 space-y-4">
          <h2 className="text-lg font-bold text-primary">زمان پاسخگویی</h2>
          <p className="text-sm font-semibold text-on-surface">{service.responseEstimate}</p>
          <p className="text-xs text-on-surface-muted leading-relaxed">
            پیش از شروع هرگونه عملیات تعمیر، هزینه نهایی به صورت مکتوب و شفاف اعلام می‌شود.
          </p>
          <div className="grid gap-2.5 pt-2">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-full bg-accent hover:bg-accent-hover text-on-accent text-sm font-bold px-4 py-2.5"
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>تماس مستقیم</span>
            </a>
            <Link
              to="/"
              className="inline-flex items-center justify-center min-h-[44px] rounded-full bg-surface-tint hover:bg-border border border-border text-on-surface text-sm font-bold px-4 py-2.5"
            >
              مشاهده همه خدمات
            </Link>
          </div>
        </aside>
      </section>
    </>
  );
}
