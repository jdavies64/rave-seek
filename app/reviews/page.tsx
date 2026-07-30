import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageHero from "@/components/PageHero";
import TestimonialWall from "@/components/TestimonialWall";
import FinalCTA from "@/components/FinalCTA";
import ConversionLadder from "@/components/ConversionLadder";
import { aggregateRating, testimonials } from "@/lib/testimonials-data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Reviews: What Clients Say About RaveSeek",
  description:
    "Client reviews of RaveSeek review automation and website builds for home service businesses. Real reviews only, with permission.",
  alternates: { canonical: `${siteConfig.url}/reviews` },
};

export default function ReviewsPage() {
  return (
    <>
      {/*
        Review / AggregateRating schema is emitted ONLY when real, verifiable
        client reviews exist. Both sources are empty today, so no review schema
        is output at all. See SETUP_TODO.md.
      */}
      <Breadcrumbs items={[{ name: "Reviews", href: "/reviews" }]} />
      <PageHero
        eyebrow="What clients say"
        h1="Reviews"
        subhead={
          aggregateRating
            ? `${aggregateRating.ratingValue} average across ${aggregateRating.reviewCount} client reviews.`
            : "We ask our own clients the same way we'd ask yours: every one of them, once the work is done."
        }
      />

      <section className="mx-auto max-w-6xl px-4 pb-16 md:px-8">
        <TestimonialWall />
      </section>

      {testimonials.length === 0 && (
        <section className="border-y-2 border-ink bg-accent-tint py-16">
          <div className="mx-auto max-w-3xl px-4 md:px-8">
            <h2 className="text-2xl font-heading font-bold md:text-3xl">
              Why this page is empty instead of full
            </h2>
            <div className="mt-4 space-y-4 text-body-text">
              <p>
                We could fill this page in ten minutes with invented quotes and stock headshots.
                Plenty of sites in this category did exactly that.
              </p>
              <p>
                Fabricated testimonials and star ratings violate the FTC&apos;s rule on consumer
                reviews whether the business is brand new or not, and there&apos;s a specific kind
                of irony in a review-automation company faking its own reviews.
              </p>
              <p>
                So this page stays honest and slightly embarrassing until real clients give us
                real feedback and permission to publish it. In the meantime, the most useful
                thing we can offer is a 30-minute call where you judge for yourself.
              </p>
              <p className="text-sm text-muted">
                Already working with us? We&apos;d be grateful for a review, and you&apos;ll see
                the draft of anything we quote before it goes live.
              </p>
            </div>
          </div>
        </section>
      )}

      <ConversionLadder formHeading="Judge for yourself on a 30-minute call." />

      <FinalCTA
        headline="See it running before you take our word for it."
        subhead="Book a demo, or start the free 2-week trial and watch real requests go out."
      />
    </>
  );
}
