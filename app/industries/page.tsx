import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageHero from "@/components/PageHero";
import IndustriesGrid from "@/components/IndustriesGrid";
import HowItWorks from "@/components/HowItWorks";
import FinalCTA from "@/components/FinalCTA";
import ConversionLadder from "@/components/ConversionLadder";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Industries We Serve — Review Automation by Trade",
  description:
    "Review automation built per trade: HVAC, lawn care, roofing, home repairs, and junk removal. The request timing changes because the job flow changes.",
  alternates: { canonical: `${siteConfig.url}/industries` },
};

export default function IndustriesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Industries", href: "/industries" }]} />
      <PageHero
        eyebrow="Built per trade"
        h1="Review Automation by Industry"
        subhead="A re-roof and a junk haul are not the same job, so they shouldn't get the same review request at the same moment. Pick your trade and see how the timing actually works."
      />

      <section className="mx-auto max-w-6xl px-4 pb-16 md:px-8">
        <IndustriesGrid />
      </section>

      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h2 className="text-3xl font-heading font-bold md:text-4xl">
            Don&apos;t see your trade?
          </h2>
          <p className="mt-4 text-body-text">
            These are the trades we have the most real reps in, so they&apos;re the ones we&apos;ve
            written pages for. We work with home service businesses outside this list too — we
            just don&apos;t publish a page pretending to know your job flow before we&apos;ve run
            it. Call{" "}
            <a href={siteConfig.phoneHref} className="font-semibold text-primary underline">
              {siteConfig.phone}
            </a>{" "}
            and tell us how your jobs close out.
          </p>
        </div>
      </section>

      <HowItWorks />
      <ConversionLadder />
      <FinalCTA />
    </>
  );
}
