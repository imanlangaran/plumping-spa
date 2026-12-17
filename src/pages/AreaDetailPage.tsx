import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Mail, MapPin, PhoneCall } from 'lucide-react';
import { siteConfig } from '../config/site';
import { getAreaBySlug } from '../data/areas';
import { getServiceBySlug } from '../data/services';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { NotFoundView } from './NotFoundView';

export function AreaDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const area = slug ? getAreaBySlug(slug) : undefined;

  useDocumentTitle(
    area
      ? `${area.name} | ${siteConfig.businessName}`
      : `محله یافت نشد | ${siteConfig.businessName}`,
    area?.shortSummary,
  );

  if (!area) {
    return (
      <NotFoundView message="محله درخواستی شما در فهرست محدوده‌های تحت پوشش پیدا نشد. می‌توانید به صفحه اصلی برگردید یا تماس بگیرید." />
    );
  }

  const featuredServices = area.featuredServiceSlugs
    .map((serviceSlug) => getServiceBySlug(serviceSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <section className="bg-primary text-on-primary py-9 md:py-12">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 min-h-[44px] text-on-hero-muted hover:text-on-primary font-semibold text-sm mb-3"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            <span>بازگشت به صفحه اصلی</span>
          </Link>

          <div className="flex items-center gap-2 text-accent text-xs font-bold mb-2">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>محدوده تحت پوشش در پورتلند</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold mb-3">{area.name}</h1>
          <p className="text-on-hero-muted text-sm sm:text-base max-w-[65ch] mb-5">
            {area.coverageDetails}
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
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 md:px-8 py-10 md:py-14 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="rounded-lg border border-border bg-surface-card p-6 space-y-4">
          <h2 className="text-lg font-bold text-primary">جزئیات پوشش و زمان حضور</h2>
          <p className="text-sm text-on-surface">
            <strong>میانگین زمان رسیدن تکنسین:</strong> {area.arrivalWindow}
          </p>
          <p className="text-sm text-on-surface">
            <strong>کدهای پستی تحت پوشش:</strong>{' '}
            <span className="bidi-ltr font-semibold" dir="ltr">
              {area.zipCodes.join(', ')}
            </span>
          </p>

          <div>
            <h3 className="text-sm font-bold text-on-surface mb-2">نقاط شاخص نزدیک:</h3>
            <div className="flex flex-wrap gap-2">
              {area.landmarks.map((landmark) => (
                <span
                  key={landmark}
                  className="inline-flex items-center min-h-[36px] px-3 py-1 rounded-full bg-surface-tint border border-border text-xs font-semibold text-on-surface"
                >
                  {landmark}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-surface-card p-6 space-y-3">
          <h2 className="text-lg font-bold text-primary">خدمات پرتقاضا در این محله</h2>
          <div className="grid gap-2.5">
            {featuredServices.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}?area=${area.slug}`}
                className="flex items-center justify-between gap-3 px-3.5 py-2.5 min-h-[44px] rounded-md bg-surface border border-border hover:border-primary text-sm font-semibold text-on-surface transition-colors"
              >
                <span>{service.name}</span>
                <ArrowRight
                  className="w-4 h-4 text-primary shrink-0 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
