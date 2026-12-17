import { Star } from 'lucide-react';
import { reviews } from '../../data/reviews';

export function ReviewsBand() {
  return (
    <section id="reviews" className="bg-surface-tint py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <div className="mb-7">
          <h2 className="text-2xl md:text-3xl font-extrabold text-primary mb-2">
            دیدگاه همسایه‌ها و مشتریان (نمونه نمایشی)
          </h2>
          <p className="text-sm sm:text-base text-on-surface-muted max-w-[65ch]">
            تمامی دیدگاه‌های زیر متن نمونه جهت ارزیابی طراحی هستند و پیش از انتشار نهایی جایگزین می‌شوند.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="rounded-lg border border-border bg-surface-card p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-full bg-surface-tint text-on-surface-muted px-3 py-1 text-xs font-semibold">
                    نظر نمایشی • {review.neighborhood}
                  </span>
                  <div
                    className="inline-flex items-center gap-0.5 text-accent"
                    aria-label={`امتیاز ${review.rating} از ۵`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-on-surface leading-relaxed">{review.quote}</p>
              </div>

              <div className="pt-2 border-t border-border flex items-center justify-between text-xs text-on-surface-muted">
                <strong className="text-on-surface font-bold">{review.authorLabel}</strong>
                <span>{review.dateLabel}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
