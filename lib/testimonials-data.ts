export type Testimonial = {
  quote: string;
  name: string;
  business: string;
  industry: string;
  rating: 1 | 2 | 3 | 4 | 5;
};

/**
 * Compliance rule (see SETUP_TODO.md): never fabricate a testimonial, name,
 * or rating. This array stays empty until real, permissioned client reviews
 * are supplied. Components reading this array render a [NEEDS REAL DATA]
 * marker and are excluded from Review/AggregateRating schema while empty.
 */
export const testimonials: Testimonial[] = [];

export const aggregateRating: { ratingValue: number; reviewCount: number } | null = null;
