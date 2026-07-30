import { testimonials } from "@/lib/testimonials-data";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-primary" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill={i < rating ? "currentColor" : "none"}
          stroke="currentColor"
          aria-hidden="true"
        >
          <path d="M10 1l2.6 5.9 6.4.6-4.8 4.3 1.4 6.2L10 14.9 4.4 18l1.4-6.2L1 7.5l6.4-.6L10 1z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialWall({ limit }: { limit?: number }) {
  const items = limit ? testimonials.slice(0, limit) : testimonials;

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-ink/40 bg-white/60 p-8 text-center">
        <p className="font-heading font-bold text-ink">[NEEDS REAL DATA]</p>
        <p className="mt-2 text-sm text-body-text">
          Real client testimonials go here once we have permissioned reviews to publish. Per our
          own compliance rules, we don&apos;t fabricate or placeholder testimonials, ratings, or
          review counts.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((t) => (
        <div key={t.name + t.business} className="rounded-2xl border-2 border-ink bg-white p-6 hard-shadow">
          <Stars rating={t.rating} />
          <p className="mt-3 text-sm text-body-text">&ldquo;{t.quote}&rdquo;</p>
          <p className="mt-4 font-heading font-bold text-sm">{t.name}</p>
          <p className="text-xs text-muted">
            {t.business} · {t.industry}
          </p>
        </div>
      ))}
    </div>
  );
}
