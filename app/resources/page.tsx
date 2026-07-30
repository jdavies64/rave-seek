import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageHero from "@/components/PageHero";
import BlogIndex from "@/components/BlogIndex";
import FinalCTA from "@/components/FinalCTA";
import ConversionLadder from "@/components/ConversionLadder";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Resources: Reviews, Local SEO & Websites for Home Service Businesses",
  description:
    "Plain-spoken guides for home service operators on getting reviews, ranking in the map pack, and building a website that books jobs.",
  alternates: { canonical: `${siteConfig.url}/resources` },
};

export default function ResourcesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Resources", href: "/resources" }]} />
      <PageHero
        eyebrow="Written for operators"
        h1="Resources"
        subhead="Answers to the things owners actually type into Google at 9pm. No gated PDFs, no email wall."
      />

      <section className="mx-auto max-w-6xl px-4 pb-16 md:px-8">
        <BlogIndex />
      </section>

      <section className="border-y-2 border-ink bg-accent-tint py-14">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-8">
          <h2 className="text-2xl font-heading font-bold md:text-3xl">
            Want the 2-minute walkthrough instead?
          </h2>
          <p className="mt-3 text-body-text">
            A short screen recording of the system running on a real account is coming here.{" "}
            <span className="font-heading font-bold text-ink">[NEEDS REAL DATA]</span>. We&apos;ll
            record it against a live client account with permission rather than mocking up a fake
            dashboard tour. Until then, the demo call covers the same ground in person.
          </p>
        </div>
      </section>

      <ConversionLadder formHeading="Question we haven't written about yet?" />
      <FinalCTA />
    </>
  );
}
