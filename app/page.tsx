import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import HowItWorks from "@/components/HowItWorks";
import ServicesGrid from "@/components/ServicesGrid";
import ComparisonTable from "@/components/ComparisonTable";
import IndustriesGrid from "@/components/IndustriesGrid";
import TestimonialWall from "@/components/TestimonialWall";
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTA from "@/components/FinalCTA";
import { siteConfig } from "@/lib/site-config";
import { pricingTiers } from "@/lib/pricing-data";
import { homeFeaturedFaqs } from "@/lib/faq-data";
import { industries } from "@/lib/industries-data";
import { faqPageSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: `${siteConfig.name}: Never Miss Another Review`,
  description:
    "Review automation for home service businesses. Every completed job gets asked, automatically. Free 2-week trial, live in one afternoon, no long-term contract.",
  alternates: { canonical: siteConfig.url },
};

export default function Home() {
  const faqs = homeFeaturedFaqs();

  return (
    <>
      <JsonLd data={faqPageSchema(faqs.map((f) => ({ q: f.q, a: f.a })))} />

      {/* 1. Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-12 pb-16 md:px-8 md:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="inline-block rounded-full border-2 border-ink bg-primary-tint px-4 py-1 text-xs font-heading font-bold uppercase tracking-wide">
              Built for home service operators
            </p>
            <h1 className="mt-4 text-4xl font-heading font-bold leading-tight md:text-5xl">
              Never miss another review.
            </h1>
            <p className="mt-4 max-w-lg text-lg text-body-text">
              RaveSeek asks every completed customer for a review, automatically, so you stop
              losing bids to the guy with 200 reviews and a worse crew. Live in one afternoon.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={siteConfig.demoLink} size="lg">
                Book a Demo
              </Button>
              <Button href="/resources" variant="outline" size="lg">
                Watch the 2-Minute Walkthrough
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted">
              Free 2-week trial · No long-term contract · Every completed job gets asked
            </p>
          </div>

          <div className="rounded-2xl border-2 border-ink bg-white p-4 hard-shadow">
            <div className="flex items-center gap-1.5 border-b-2 border-ink pb-3">
              <span className="h-3 w-3 rounded-full bg-primary" />
              <span className="h-3 w-3 rounded-full bg-accent" />
              <span className="h-3 w-3 rounded-full bg-ink/20" />
              <span className="ml-2 text-xs font-semibold text-muted">
                RaveSeek Request Queue
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {[
                { name: "Marisol P.", trade: "HVAC tune-up", status: "Request sent" },
                { name: "Dan R.", trade: "Roof repair", status: "Reviewed ★★★★★" },
                { name: "Lena C.", trade: "Lawn cleanup", status: "Follow-up scheduled" },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex items-center justify-between rounded-xl border-2 border-ink/10 bg-bg px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold">{row.name}</p>
                    <p className="text-xs text-muted">{row.trade}</p>
                  </div>
                  <span className="text-xs font-semibold text-primary">{row.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust strip */}
      <section className="border-y-2 border-ink bg-accent-tint py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 text-center font-heading text-sm font-bold uppercase tracking-wide text-accent md:px-8">
          {industries.map((ind) => (
            <span key={ind.slug}>{ind.name}</span>
          ))}
        </div>
      </section>

      {/* 3. The problem */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center md:px-8">
        <h2 className="text-3xl font-heading font-bold md:text-4xl">
          You&apos;ve got hundreds of happy customers. Google shows a dozen reviews.
        </h2>
        <p className="mt-4 text-lg text-body-text">
          Meanwhile the competitor down the road, with a worse crew and sloppier work, has 200
          reviews and outranks you on the map every single search. That gap isn&apos;t about who
          does better work. It&apos;s about who asks.
        </p>
      </section>

      {/* 4. How it works */}
      <HowItWorks />

      {/* 5. Services */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">What We Do</h2>
        <div className="mt-10">
          <ServicesGrid />
        </div>
      </section>

      {/* 6. Why RaveSeek is different */}
      <section className="bg-accent-tint border-y-2 border-ink py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2 md:px-8">
          <div className="rounded-2xl border-2 border-ink bg-white p-8 hard-shadow aspect-video flex items-center justify-center text-center">
            <p className="text-sm text-muted px-6">
              [Photo of real work: pressure washing job in progress]
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-heading font-bold md:text-4xl">
              Built by someone who does the work, not someone who read about it.
            </h2>
            <p className="mt-4 text-body-text">
              RaveSeek started because its founder ran a pressure washing company and watched
              good jobs pile up with nothing to show for them on Google. Every part of this
              system was built to fix that problem first, and it&apos;s still running that same
              business today.
            </p>
            <Button href="/about" variant="outline" className="mt-6">
              Read the Full Story
            </Button>
          </div>
        </div>
      </section>

      {/* 7. Comparison table */}
      <ComparisonTable />

      {/* 8. Case study spotlight */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center md:px-8">
        <h2 className="text-3xl font-heading font-bold md:text-4xl">Real Results</h2>
        <div className="mt-8 rounded-2xl border-2 border-dashed border-ink/40 bg-white/60 p-10">
          <p className="font-heading font-bold text-ink">[NEEDS REAL DATA]</p>
          <p className="mt-2 text-sm text-body-text">
            A real client spotlight (one business, one number, one quote) goes here once we
            have a permissioned case study to publish.
          </p>
          <Link href="/case-studies" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
            See the Case Studies page →
          </Link>
        </div>
      </section>

      {/* 9. Industries grid */}
      <section className="bg-accent-tint border-y-2 border-ink py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">
            Built for Trades Like Yours
          </h2>
          <div className="mt-10">
            <IndustriesGrid />
          </div>
        </div>
      </section>

      {/* 10. Pricing preview */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">
          Simple, Honest Pricing
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pricingTiers.map((tier) => (
            <div
              key={tier.slug}
              className={`rounded-2xl border-2 border-ink bg-white p-6 text-center ${
                tier.featured ? "hard-shadow-primary" : "hard-shadow"
              }`}
            >
              <p className="font-heading text-xl font-bold">{tier.name}</p>
              <p className="mt-2 font-heading text-3xl font-bold">
                ${tier.monthlyPrice}
                <span className="text-base text-body-text">/mo</span>
              </p>
              <p className="mt-2 text-xs text-muted">2-week free trial</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button href="/pricing" variant="outline">
            See Full Pricing
          </Button>
        </div>
      </section>

      {/* 11. Reviews */}
      <section className="bg-accent-tint border-y-2 border-ink py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">
            What Clients Say
          </h2>
          <div className="mt-10">
            <TestimonialWall limit={3} />
          </div>
        </div>
      </section>

      {/* 12. FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16 md:px-8">
        <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">
          Frequently Asked Questions
        </h2>
        <div className="mt-10">
          <FAQAccordion items={faqs} />
        </div>
        <div className="mt-6 text-center">
          <Link href="/faq" className="text-sm font-semibold text-primary hover:underline">
            See all FAQs →
          </Link>
        </div>
      </section>

      {/* 13. Final CTA */}
      <FinalCTA />
    </>
  );
}
