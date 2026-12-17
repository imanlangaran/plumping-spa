import { useEffect, useRef, useState } from 'react';
import { processSteps } from '../../data/processSteps';

function getReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function HowItWorksBand() {
  const [reducedMotion, setReducedMotion] = useState<boolean>(getReducedMotion);
  const [progress, setProgress] = useState<number>(() => (getReducedMotion() ? 1 : 0.35));
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
      if (event.matches) {
        setProgress(1);
      }
    };
    mq.addEventListener('change', handleChange);
    return () => {
      mq.removeEventListener('change', handleChange);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(1);
      return;
    }

    const updateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const ratio = Math.min(1, Math.max(0.25, (vh - rect.top) / (rect.height + vh * 0.35)));
      setProgress(ratio);
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              if (entries.some((entry) => entry.isIntersecting)) {
                updateProgress();
              }
            },
            { threshold: [0, 0.25, 0.6, 1] },
          )
        : null;

    if (observer && sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', updateProgress);
    };
  }, [reducedMotion]);

  const effectiveProgress = reducedMotion ? 1 : progress;

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className="bg-surface-tint py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-primary mb-2">
            مراحل انجام کار با آبِ آرام
          </h2>
          <p className="text-sm sm:text-base text-on-surface-muted max-w-[65ch]">
            روند شفاف چهارمرحله‌ای که از لحظه تماس تا تحویل تمیز محل کار همراه شماست.
          </p>
        </div>

        <div
          className="h-2 w-full rounded-full bg-border overflow-hidden mb-8"
          aria-hidden="true"
        >
          <div
            data-testid="process-progress-fill"
            className="h-full bg-secondary origin-right transition-transform duration-150"
            style={{ transform: `scaleX(${effectiveProgress.toFixed(3)})` }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {processSteps.map((step) => (
            <article
              key={step.numberLabel}
              className="rounded-lg border border-border bg-surface-card p-5 flex flex-col gap-2"
            >
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary text-sm font-extrabold">
                {step.numberLabel}
              </div>
              <h3 className="text-base font-bold text-primary">{step.title}</h3>
              <p className="text-sm text-on-surface-muted leading-relaxed">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
