import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageHero from "@/components/PageHero";
import FinalCTA from "@/components/FinalCTA";
import ConversionLadder from "@/components/ConversionLadder";
import { caseStudies } from "@/lib/case-studies-data";
import { siteConfig } from "@/lib/site-config";

/**
 * Template only. `caseStudies` is deliberately empty until real, permissioned
 * client data exists, so this route generates zero pages today. Add entries to
 * lib/case-studies-data.ts and the detail pages appear automatically.
 * See SETUP_TODO.md.
 */
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return {};
  return {
    title: `${study.clientType} Case Study: ${study.headlineNumber}`,
    description: `How a ${study.industry.toLowerCase()} business used RaveSeek review automation: ${study.headlineNumber} over ${study.dateRange}.`,
    alternates: { canonical: `${siteConfig.url}/case-studies/${study.slug}` },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Case Studies", href: "/case-studies" },
          { name: study.clientType, href: `/case-studies/${study.slug}` },
        ]}
      />
      <PageHero eyebrow={study.industry} h1={`${study.clientType}: ${study.headlineNumber}`}>
        <p className="text-sm text-muted">{study.dateRange}</p>
      </PageHero>

      <section className="mx-auto max-w-3xl space-y-10 px-4 pb-16 md:px-8">
        <div>
          <h2 className="text-2xl font-heading font-bold">The situation before</h2>
          <p className="mt-3 text-body-text">{study.before}</p>
        </div>
        <div>
          <h2 className="text-2xl font-heading font-bold">What we set up</h2>
          <p className="mt-3 text-body-text">{study.setup}</p>
        </div>
        <div>
          <h2 className="text-2xl font-heading font-bold">What changed</h2>
          <p className="mt-3 text-body-text">{study.results}</p>
        </div>
        <blockquote className="rounded-2xl border-2 border-ink bg-white p-6 hard-shadow">
          <p className="text-lg text-body-text">&ldquo;{study.quote}&rdquo;</p>
          <footer className="mt-3 font-heading font-bold text-sm">
            {study.quoteName}, {study.clientType}
          </footer>
        </blockquote>
        <div>
          <h2 className="text-2xl font-heading font-bold">What happens next</h2>
          <p className="mt-3 text-body-text">
            The system keeps running on every completed job. The next step for this shop is
            pairing it with a site built to convert the traffic those reviews bring in.
          </p>
        </div>
        <Link href="/case-studies" className="inline-block text-sm font-semibold text-primary hover:underline">
          ← All case studies
        </Link>
      </section>

      <ConversionLadder />
      <FinalCTA />
    </>
  );
}
