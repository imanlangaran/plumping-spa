import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Droplets, Flame, Gauge, Shield, Wrench } from 'lucide-react';
import {
  serviceCategories,
  services,
  type ServiceCategory,
  type ServiceItem,
} from '../../data/services';

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  const cls = 'w-5 h-5 text-primary shrink-0';
  switch (iconKey) {
    case 'droplets':
      return <Droplets className={cls} aria-hidden="true" />;
    case 'flame':
      return <Flame className={cls} aria-hidden="true" />;
    case 'gauge':
      return <Gauge className={cls} aria-hidden="true" />;
    case 'shield':
      return <Shield className={cls} aria-hidden="true" />;
    default:
      return <Wrench className={cls} aria-hidden="true" />;
  }
}

export function ServicesExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ServiceCategory>('all');

  const visibleServices =
    selectedCategory === 'all'
      ? services
      : services.filter((item) => item.category === selectedCategory);

  return (
    <section id="services" className="py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-primary mb-2">
            خدمات تخصصی لوله‌کشی
          </h2>
          <p className="text-sm sm:text-base text-on-surface-muted max-w-[65ch]">
            دسته‌بندی مورد نظر را انتخاب کنید یا برای مشاهده جزئیات کامل هر خدمت، روی کارت آن بزنید.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="فیلتر دسته‌بندی خدمات"
          className="flex flex-wrap gap-2 mb-7"
        >
          {serviceCategories.map((cat) => {
            const isSelected = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat.key)}
                className={`inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                  isSelected
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-tint text-on-surface border-border hover:border-primary'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleServices.map((service) => (
            <article
              key={service.slug}
              className="flex flex-col justify-between gap-4 rounded-lg border border-border bg-surface-card p-6 hover:border-primary transition-colors"
            >
              <div>
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface-tint mb-3">
                  <ServiceIcon iconKey={service.iconKey} />
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">{service.name}</h3>
                <p className="text-sm text-on-surface-muted leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-border text-xs sm:text-sm">
                <span className="text-on-surface-muted font-medium">
                  {service.responseEstimate}
                </span>
                <Link
                  to={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-2 font-bold text-primary hover:text-primary-hover shrink-0"
                >
                  <span>جزئیات</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
