import { stats } from '../../data/stats';

export function StatsRow() {
  return (
    <section
      aria-label="آمار خدمات"
      className="bg-surface-card border-b border-border py-8"
    >
      <div className="mx-auto max-w-[1200px] px-4 md:px-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="rounded-lg border border-border bg-surface p-4 text-center"
          >
            <div className="text-lg sm:text-xl font-extrabold text-primary mb-1">
              {stat.value}
            </div>
            <div className="text-xs sm:text-sm text-on-surface-muted">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
