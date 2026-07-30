# RaveSeek Website — Setup TODO

This file tracks every placeholder or provisional value shipped in the initial
build, and exactly what has to happen before each one gets swapped for the
real thing. Check this file before every launch review.

## Swap when infrastructure goes live

| Placeholder | Current value | Trigger condition | Where it lives |
|---|---|---|---|
| Phone number | `623-236-4745` | Swap when the GHL (GoHighLevel) sub-account phone is live | `lib/site-config.ts` → `phone` (used site-wide: nav, footer, mobile sticky CTA, Contact page, About page) |
| Demo booking link | `https://calendly.com/jacksondavies64/30min` | Swap when the GHL calendar is live | `lib/site-config.ts` → `demoLink` (used site-wide: nav "Book a Demo", hero CTAs, final CTA bands, Contact page embed) |
| Lead form destination | `mailto:hello@raveseek.com` | Swap when the GHL webhook exists | `lib/site-config.ts` → `leadFormEndpoint` + `components/LeadForm.tsx` (currently a `mailto:` form action — replace with a real POST to the webhook URL and re-test the SMS consent checkbox submits correctly) |
| Self-serve onboarding / "Start Getting Reviews" CTA | Points to the Calendly link / Contact page (no fake onboarding flow) | Swap once a real self-serve onboarding flow exists | `lib/site-config.ts` → `onboardingLink` (currently `null`, falls back to `demoLink`) |
| Client "Log In" nav item | Omitted entirely (not a dead link) | Add back once a real client dashboard/login URL exists | `components/Nav.tsx`, `components/Footer.tsx` — add a `dashboardLink` to `site-config.ts` and re-add the nav item when it's real |

## Expand when the business grows

| Placeholder | Current value | Trigger condition | Where it lives |
|---|---|---|---|
| Industries served | HVAC, Lawn Care, Roofing, Repairs, Junk Removal (5 pages) | Add a new industry page only when a real case study or client exists in that trade — do not pre-build speculative industry pages | `app/industries/*` — one folder per industry, cross-linked to 2 siblings each |
| Pricing | Review Automation: Starter $99 / Growth $179 / Pro $279 per mo (or $84 / $150 / $233 per mo billed annually), all with a 2-week free trial. Websites: quote-based, no fixed number invented. | Revisit and "unlock" a firmer number once real Brightwork data justifies it. This is a provisional price, not a tested one | `lib/pricing-data.ts` (single source of truth — the pricing page, home preview, service pages, and pricing schema all read from it) |
| Competitor price ranges | Category ranges cited on `/pricing` ("$300–$600+/mo", "$1,000+/mo retainers") with a disclaimer that they are publicly advertised ranges | Re-verify against current published vendor pricing before launch, and re-check periodically — stale competitor claims are a substantiation risk | `app/pricing/page.tsx` → `alternatives`, `components/ComparisonTable.tsx` → `rows` |

## Genuinely blank — nothing to swap yet, by design

Per the compliance rules in the build brief, these are **never** filled with
invented numbers or fabricated quotes. They render with a visible
`[NEEDS REAL DATA]` marker and are excluded from all schema markup
(no `Review`/`AggregateRating` JSON-LD until real data lands) until real,
permissioned data is supplied:

- Proof metrics (reviews generated, median first-response time, clients served,
  review rate on completed jobs, months operating) — Home page trust strip,
  About page stats block.
- Case studies — Case Studies directory and detail pages.
- Client testimonials / star ratings — Home page, Reviews page, Services pages.

When real data exists, add it directly in `lib/testimonials-data.ts` and
`lib/case-studies-data.ts` — the components already know how to render real
entries and will automatically drop the `[NEEDS REAL DATA]` marker and start
emitting `Review`/`AggregateRating` schema once an array is non-empty.

## Other build notes (not user-supplied, my defaults — flag if you want these changed)

- **Stack:** Next.js (App Router) + Tailwind CSS, static-friendly, deployable
  anywhere.
- **Style direction:** Playful & Bold (per your choice) — hard offset drop
  shadows, rounded-square cards, warm palette.
- **Colors (my pick, no hex given):** Primary `#F2542D` (Rave Orange), Accent
  `#1B3B5F` (deep navy), warm off-white background `#FFF8F2`. Full token set
  in `app/globals.css`.
- **Fonts (my pick, none given):** Headings — Space Grotesk. Body — Inter.
  Both Google Fonts, loaded via `next/font`.
- **Logo:** No file supplied — built a text-based "Rave Seek" wordmark lockup
  in `components/Logo.tsx`. Swap for a real logo file whenever one exists.
- **Base city/state:** Omitted — you told me it's not relevant for RaveSeek,
  so the About page tells the founder story with no origin-city anchor.
- **Website service pricing:** No number was supplied, so the Websites
  service page routes to "Book a demo" for a quote instead of a made-up
  price. Flag if you'd rather have a real starting price published.
- **Founder name in bylines:** Blog articles and the About page are written
  in first person as "Jackson Davies" (`siteConfig.founderName`). Change
  there if you want a different byline.
- **Social links:** `facebook.com/raveseek` and `instagram.com/raveseek` are
  assumed handles in `lib/site-config.ts` and are also emitted in the
  Organization schema `sameAs`. Verify or remove before launch — a `sameAs`
  pointing at a profile you don't own is worse than omitting it.
- **Origin story photos:** Home and About render bracketed
  `[Photo of real work: ...]` placeholders where real job photos belong. The
  brief calls for real work photos, not stock, so these are intentionally
  left as visible gaps rather than filled with stock imagery.
- **The 2-minute walkthrough** CTA (in the hero and final CTA bands) currently
  points at `/resources`, where a `[NEEDS REAL DATA]` note explains the video
  isn't recorded yet. Point it at the real video once it exists.

## Every [BRACKET] from the original prompt — final disposition

- Tagline → **filled**: "Never miss another review."
- Logo upload/URL → **placeholder** (text lockup, see above)
- Primary/secondary hex → **my pick** (see above)
- Fonts → **my pick** (see above)
- Phone → **filled**, provisional (see swap table above)
- Base/origin city → **omitted** (not relevant)
- Demo booking link → **filled**, provisional (see swap table above)
- Self-serve onboarding link → **none**, CTA points to demo link instead
- Client login/dashboard link → **none**, nav item omitted entirely
- Lead form CRM/webhook → **filled**, provisional (`mailto:hello@raveseek.com`)
- Primary service → **filled**: automated review collection for home service
  businesses
- All services → **filled**: Review Automation, Websites built to book jobs
- Industries served → **filled**: HVAC, Lawn Care, Roofing, Repairs, Junk
  Removal
- Pricing tiers → **filled**, provisional (see swap table above)
- Differentiators → **filled**: free 2-week trial, set up in one afternoon,
  no long-term contract, every completed job gets asked
- Founder story → **filled**: cost analyst by day, finance degree, got
  involved in review automation to help local businesses get more reviews
  and improve their online presence
- Proof metrics → **blank by design**, `[NEEDS REAL DATA]`
- Case studies → **blank by design**, `[NEEDS REAL DATA]`
- Real reviews to feature → **blank by design**, `[NEEDS REAL DATA]`
