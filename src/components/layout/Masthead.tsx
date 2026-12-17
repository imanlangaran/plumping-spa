import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronDown, Droplet, Mail, Menu, PhoneCall, X } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { services } from '../../data/services';
import { areas } from '../../data/areas';

type ActiveMenu = 'services' | 'areas' | 'mobile' | null;

export function Masthead() {
  const [activeMenu, setActiveMenu] = useState<ActiveMenu>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const servicesBtnRef = useRef<HTMLButtonElement | null>(null);
  const areasBtnRef = useRef<HTMLButtonElement | null>(null);
  const mobileBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = (restoreFocus: boolean) => {
    setActiveMenu(null);
    if (restoreFocus && lastTriggerRef.current) {
      lastTriggerRef.current.focus();
      lastTriggerRef.current = null;
    }
  };

  const toggleMenu = (
    target: Exclude<ActiveMenu, null>,
    triggerEl: HTMLButtonElement | null,
  ) => {
    setActiveMenu((prev) => {
      if (prev === target) {
        lastTriggerRef.current = null;
        return null;
      }
      lastTriggerRef.current = triggerEl;
      return target;
    });
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && activeMenu !== null) {
        event.preventDefault();
        closeMenu(true);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        activeMenu !== null &&
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        closeMenu(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [activeMenu]);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setActiveMenu(null);
  }, [location.pathname, location.hash]);

  const handleHowItWorksClick = () => {
    closeMenu(false);
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth';

    if (location.pathname !== '/') {
      navigate('/');
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
      scrollTimerRef.current = window.setTimeout(() => {
        document.getElementById('how-it-works')?.scrollIntoView({ behavior });
      }, 60);
      return;
    }
    document.getElementById('how-it-works')?.scrollIntoView({ behavior });
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-surface-card/95 backdrop-blur-sm border-b border-border"
    >
      <div className="mx-auto max-w-[1200px] px-4 md:px-8 flex items-center justify-between gap-2 min-h-[68px]">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 min-h-[44px] font-extrabold text-base text-primary min-w-0 rounded-md"
          aria-label={`صفحه اصلی ${siteConfig.businessName}`}
        >
          <span
            className="w-9 h-9 rounded-md bg-primary text-on-primary grid place-items-center shrink-0"
            aria-hidden="true"
          >
            <Droplet className="w-5 h-5" />
          </span>
          <span className="truncate">{siteConfig.businessName}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1.5" aria-label="منوی اصلی">
          <button
            ref={servicesBtnRef}
            type="button"
            aria-expanded={activeMenu === 'services'}
            aria-controls="mega-services"
            onClick={() => toggleMenu('services', servicesBtnRef.current)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-full text-sm font-semibold text-on-surface hover:bg-surface-tint hover:text-primary aria-[expanded=true]:bg-surface-tint aria-[expanded=true]:text-primary transition-colors"
          >
            <span>خدمات</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                activeMenu === 'services' ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          <button
            ref={areasBtnRef}
            type="button"
            aria-expanded={activeMenu === 'areas'}
            aria-controls="mega-areas"
            onClick={() => toggleMenu('areas', areasBtnRef.current)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-full text-sm font-semibold text-on-surface hover:bg-surface-tint hover:text-primary aria-[expanded=true]:bg-surface-tint aria-[expanded=true]:text-primary transition-colors"
          >
            <span>محدوده خدمات</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                activeMenu === 'areas' ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={handleHowItWorksClick}
            className="inline-flex items-center min-h-[44px] px-3.5 py-2 rounded-full text-sm font-semibold text-on-surface hover:bg-surface-tint hover:text-primary transition-colors"
          >
            مراحل کار
          </button>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={siteConfig.phoneHref}
            aria-label={`تماس فوری با شماره ${siteConfig.phoneDisplay}`}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 sm:px-4 py-2 rounded-full bg-accent hover:bg-accent-hover text-on-accent font-bold text-xs sm:text-sm whitespace-nowrap transition-colors"
          >
            <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>تماس فوری</span>
          </a>

          <button
            ref={mobileBtnRef}
            type="button"
            aria-expanded={activeMenu === 'mobile'}
            aria-controls="mobile-drawer"
            aria-label={activeMenu === 'mobile' ? 'بستن منوی موبایل' : 'باز کردن منوی موبایل'}
            onClick={() => toggleMenu('mobile', mobileBtnRef.current)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-border bg-surface-card text-on-surface hover:bg-surface-tint"
          >
            {activeMenu === 'mobile' ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {activeMenu === 'services' && (
        <div
          id="mega-services"
          role="region"
          aria-label="فهرست خدمات"
          className="hidden md:block bg-surface-card border-t border-border shadow-menu py-6"
        >
          <div className="mx-auto max-w-[1200px] px-8 grid grid-cols-3 gap-3.5">
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                onClick={() => closeMenu(false)}
                className="flex flex-col gap-1 p-3.5 rounded-md border border-border bg-surface hover:border-primary hover:bg-surface-tint min-h-[44px] transition-colors text-start"
              >
                <strong className="text-sm font-bold text-primary">{service.name}</strong>
                <span className="text-xs text-on-surface-muted line-clamp-2">
                  {service.shortDescription}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {activeMenu === 'areas' && (
        <div
          id="mega-areas"
          role="region"
          aria-label="محله‌های تحت پوشش"
          className="hidden md:block bg-surface-card border-t border-border shadow-menu py-6"
        >
          <div className="mx-auto max-w-[1200px] px-8 grid grid-cols-3 gap-3.5">
            {areas.map((area) => (
              <Link
                key={area.slug}
                to={`/areas/${area.slug}`}
                onClick={() => closeMenu(false)}
                className="flex flex-col gap-1 p-3.5 rounded-md border border-border bg-surface hover:border-primary hover:bg-surface-tint min-h-[44px] transition-colors text-start"
              >
                <strong className="text-sm font-bold text-primary">{area.name}</strong>
                <span className="text-xs text-on-surface-muted">
                  حضور در {area.arrivalWindow} • کد پستی{' '}
                  <span className="bidi-ltr" dir="ltr">
                    {area.zipCodes[0]}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {activeMenu === 'mobile' && (
        <div
          id="mobile-drawer"
          role="region"
          aria-label="منوی موبایل"
          className="md:hidden bg-surface-card border-t border-border p-4 shadow-menu max-h-[80vh] overflow-y-auto"
        >
          <div className="mb-4">
            <h3 className="text-xs font-bold text-on-surface-muted mb-2">خدمات لوله‌کشی</h3>
            <div className="grid gap-2">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  onClick={() => closeMenu(false)}
                  className="flex items-center justify-between px-3 py-2.5 min-h-[44px] rounded-md bg-surface border border-border text-sm font-semibold text-on-surface hover:border-primary"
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

          <div className="mb-4">
            <h3 className="text-xs font-bold text-on-surface-muted mb-2">محله‌های پورتلند</h3>
            <div className="grid gap-2">
              {areas.map((area) => (
                <Link
                  key={area.slug}
                  to={`/areas/${area.slug}`}
                  onClick={() => closeMenu(false)}
                  className="flex items-center justify-between px-3 py-2.5 min-h-[44px] rounded-md bg-surface border border-border text-sm font-semibold text-on-surface hover:border-primary"
                >
                  <span>{area.name}</span>
                  <ArrowRight
                    className="w-4 h-4 text-primary shrink-0 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>

          <div className="grid gap-2 pt-2 border-t border-border">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] rounded-full bg-accent hover:bg-accent-hover text-on-accent text-sm font-bold px-4 py-2.5"
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>تماس فوری</span>
              <span className="bidi-ltr" dir="ltr">
                {siteConfig.phoneDisplay}
              </span>
            </a>
            <a
              href={siteConfig.emailHref}
              className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] rounded-full bg-primary hover:bg-primary-hover text-on-primary text-sm font-bold px-4 py-2.5"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>ارسال ایمیل:</span>
              <span className="bidi-ltr text-xs" dir="ltr">
                {siteConfig.email}
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
