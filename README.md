# RaveSeek

Lead-generation website for RaveSeek — review automation and websites for home
service businesses.

Built with Next.js (App Router) + Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

## Before launch

See **[SETUP_TODO.md](./SETUP_TODO.md)** for every placeholder value in the build
and the trigger condition for swapping it (phone number, demo link, lead form
webhook, pricing, industry expansion).

## Project layout

- `app/` — routes (App Router), one folder per page
- `components/` — shared UI (nav, footer, CTA bands, forms, schema helpers)
- `lib/` — content and config data: `site-config.ts`, `services-data.ts`,
  `industries-data.ts`, `pricing-data.ts`, `faq-data.ts`, `blog-data.ts`,
  plus deliberately-empty `testimonials-data.ts`, `case-studies-data.ts`,
  and `proof-metrics-data.ts`

## Compliance notes

This site is built around three non-negotiables. Read before editing copy:

1. **No review gating.** Every request sequence described on the site goes to
   *all* completed customers. Never write copy promising more 5-star reviews,
   fewer negative reviews, or that bad reviews get caught first.
2. **No fabricated proof.** Testimonials, ratings, review counts, and results
   numbers come from real permissioned data or they render a visible
   `[NEEDS REAL DATA]` marker and stay out of schema markup.
3. **SMS consent.** Every form collecting a phone number has an explicit,
   unchecked-by-default consent checkbox naming RaveSeek, the message purpose,
   rates, and STOP opt-out, matching the SMS Terms page and A2P 10DLC
   registration.
