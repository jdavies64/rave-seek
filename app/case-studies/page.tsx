import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageHero from "@/components/PageHero";
import FinalCTA from "@/components/FinalCTA";
import ConversionLadder from "@/components/ConversionLadder";
import { caseStudies } from "@/lib/case-studies-data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Case Studies: Review Automation Results",
  description:
    "Real, permissioned client results from RaveSeek review automation and website builds for home service businesses.",
  alternates: { canonical: `${siteConfig.url}/case-studies` },
};

export default function CaseStudiesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Case Studies", href: "/case-studies" }]} />
      <PageHero
        eyebrow="Real numbers only"
        h1="Case Studies"
        subhead="When we publish a case study here, it's a real business with real numbers and their permission to use them."
      />

      <section className="mx-auto max-w-5xl px-4 pb-16 md:px-8">
        {caseStudies.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-ink/40 bg-white/60 p-10 text-center">
            <p className="font-heading text-lg font-bold text-ink">[NEEDS REAL DATA]</p>
            <div className="mx-auto mt-4 max-w-xl space-y-4 text-body-text">
              <p>
                We don&apos;t have published case studies yet, and we&apos;re not going to invent
                them to fill this page.
              </p>
              <p>
                Fabricated results and testimonials violate the FTC&apos;s rule on consumer
                reviews whether a site is live or not, and frankly you should distrust any vendor
                whose case studies appeared the same week their website did.
              </p>
              <p>
                What we can do instead: get on a 30-minute call and walk through exactly how the
                system would run on your job flow, then you decide. If you want to hear it from
                the founder directly, email{" "}
                <a
                  href={`mailto:${siteConfig.founderEmail}`}
                  className="font-semibold text-primary underline"
                >
                  {siteConfig.founderEmail}
                </a>
                .
              </p>
              <p className="text-sm text-muted">
                Already a client with results worth showing? We&apos;d love to write it up, with
                your review of the draft before anything goes live.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {caseStudies.map((study) => (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                className="group rounded-2xl border-2 border-ink bg-white p-6 hard-shadow transition-transform hover:-translate-y-1"
              >
                <span className="inline-block rounded-full border-2 border-ink bg-primary-tint px-3 py-1 text-xs font-heading font-bold">
                  {study.industry}
                </span>
                <p className="mt-4 font-heading text-3xl font-bold text-primary">
                  {study.headlineNumber}
                </p>
                <p className="mt-2 font-heading font-bold">{study.clientType}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-primary group-hover:underline">
                  Read the full study →
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <ConversionLadder formHeading="Want to know what this would look like for your shop?" />

      <FinalCTA
        headline="No case study to show you yet. Here's the next best thing."
        subhead="A 30-minute call where we look at your actual Google profile and job flow together."
      />
    </>
  );
}
