import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { areas } from '../../data/areas';

export function ServiceAreasMap() {
  const [activeAreaSlug, setActiveAreaSlug] = useState<string | null>(null);

  return (
    <section id="areas" className="py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <div className="mb-7">
          <h2 className="text-2xl md:text-3xl font-extrabold text-primary mb-2">
            نقشه محله‌های تحت پوشش در اطراف رودخانه ویلامت
          </h2>
          <p className="text-sm sm:text-base text-on-surface-muted max-w-[65ch]">
            برای مشاهده زمان رسیدن تکنسین و خدمات هر محله، روی نقطه نقشه یا نام محله در فهرست بزنید.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-6 items-start">
          <div
            dir="ltr"
            className="relative rounded-xl border border-border bg-surface-tint overflow-hidden"
          >
            <svg
              viewBox="0 0 800 500"
              aria-hidden="true"
              className="block w-full h-auto"
            >
              <rect width="800" height="500" fill="#EBF1EE" />
              <path
                d="M0 125H800M0 250H800M0 375H800M200 0V500M400 0V500M600 0V500"
                stroke="#D5E2DD"
                strokeWidth="1"
              />
              <path
                d="M240 0 C255 85, 315 125, 330 210 C345 295, 395 340, 415 500"
                fill="none"
                stroke="#2A7B76"
                strokeWidth="38"
                strokeLinecap="round"
                opacity="0.28"
              />
              <path
                d="M240 0 C255 85, 315 125, 330 210 C345 295, 395 340, 415 500"
                fill="none"
                stroke="#1F5E5B"
                strokeWidth="18"
                strokeLinecap="round"
                opacity="0.65"
              />
              <line
                x1="270"
                y1="150"
                x2="380"
                y2="150"
                stroke="#163C36"
                strokeWidth="4"
                strokeDasharray="6 4"
              />
              <line
                x1="305"
                y1="245"
                x2="415"
                y2="245"
                stroke="#163C36"
                strokeWidth="4"
                strokeDasharray="6 4"
              />
              <line
                x1="340"
                y1="355"
                x2="455"
                y2="355"
                stroke="#163C36"
                strokeWidth="4"
                strokeDasharray="6 4"
              />
              <text
                x="400"
                y="472"
                textAnchor="middle"
                fill="#163C36"
                fontFamily="Tahoma, sans-serif"
                fontSize="14"
                fontWeight="700"
              >
                رودخانه ویلامت (Willamette River)
              </text>
            </svg>

            {areas.map((area) => {
              const isActive = activeAreaSlug === area.slug;
              const leftPercent = `${(area.mapPin.x / 800) * 100}%`;
              const topPercent = `${(area.mapPin.y / 500) * 100}%`;

              return (
                <Link
                  key={area.slug}
                  dir="rtl"
                  to={`/areas/${area.slug}`}
                  aria-label={`محله ${area.name} — حضور ${area.arrivalWindow}`}
                  onMouseEnter={() => setActiveAreaSlug(area.slug)}
                  onMouseLeave={() => setActiveAreaSlug(null)}
                  onFocus={() => setActiveAreaSlug(area.slug)}
                  onBlur={() => setActiveAreaSlug(null)}
                  style={{
                    left: leftPercent,
                    top: topPercent,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className={`absolute inline-flex items-center gap-1 min-h-[44px] px-2.5 py-1.5 rounded-full text-xs font-bold shadow-sm transition-colors focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive
                      ? 'bg-accent text-on-accent z-10'
                      : 'bg-secondary text-on-secondary hover:bg-primary'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{area.shortPinLabel}</span>
                </Link>
              );
            })}
          </div>

          <div className="grid gap-3" aria-label="فهرست محله‌های تحت پوشش">
            {areas.map((area) => {
              const isActive = activeAreaSlug === area.slug;
              return (
                <Link
                  key={area.slug}
                  to={`/areas/${area.slug}`}
                  onMouseEnter={() => setActiveAreaSlug(area.slug)}
                  onMouseLeave={() => setActiveAreaSlug(null)}
                  onFocus={() => setActiveAreaSlug(area.slug)}
                  onBlur={() => setActiveAreaSlug(null)}
                  className={`flex items-center justify-between gap-3 p-4 min-h-[44px] rounded-lg border transition-colors focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive
                      ? 'border-primary bg-surface-tint'
                      : 'border-border bg-surface-card hover:border-primary'
                  }`}
                >
                  <div>
                    <strong className="block text-sm sm:text-base font-bold text-primary">
                      {area.name}
                    </strong>
                    <span className="text-xs sm:text-sm text-on-surface-muted">
                      حضور {area.arrivalWindow} • کد پستی{' '}
                      <span className="bidi-ltr" dir="ltr">
                        {area.zipCodes[0]}
                      </span>
                    </span>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-primary shrink-0 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
