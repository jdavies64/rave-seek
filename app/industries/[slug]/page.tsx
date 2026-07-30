import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTA from "@/components/FinalCTA";
import ConversionLadder from "@/components/ConversionLadder";
import JsonLd from "@/components/JsonLd";
import { industries, getIndustry } from "@/lib/industries-data";
import { faqPageSchema, serviceSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return {
    title: industry.h1,
    description: industry.metaDescription,
    alternates: { canonical: `${siteConfig.url}/industries/${industry.slug}` },
  };
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const siblings = industry.siblings
    .map((s) => getIndustry(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: `Review Automation for ${industry.pluralLabel}`,
            description: industry.metaDescription,
            url: `${siteConfig.url}/industries/${industry.slug}`,
          }),
          faqPageSchema(industry.faq),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Industries", href: "/industries" },
          { name: industry.name, href: `/industries/${industry.slug}` },
        ]}
      />

      <PageHero eyebrow={`For ${industry.name.toLowerCase()} operators`} h1={industry.h1}>
        <p className="max-w-2xl text-lg text-body-text">{industry.leadParagraph}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href={siteConfig.demoLink} size="lg">
            Book a Demo
          </Button>
          <Button href="/pricing" variant="outline" size="lg">
            See Pricing
          </Button>
        </div>
      </PageHero>

      {/* Where reviews break down */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <h2 className="text-3xl font-heading font-bold md:text-4xl">
            Where reviews break down in {industry.name.toLowerCase()} work
          </h2>
          <div className="mt-8 space-y-4">
            {industry.breakdownPoints.map((point, i) => (
              <div
                key={i}
                className="flex gap-4 rounded-2xl border-2 border-ink bg-white p-5 hard-shadow-sm"
              >
                <span className="font-heading text-2xl font-bold text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-sm text-body-text">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trigger logic */}
      <section className="mx-auto max-w-3xl px-4 py-16 md:px-8">
        <h2 className="text-3xl font-heading font-bold md:text-4xl">
          {industry.triggerLogic.title}
        </h2>
        <p className="mt-5 text-body-text">{industry.triggerLogic.body}</p>
        <p className="mt-4 text-body-text">
          Every completed job gets the request, without exception. We change{" "}
          <em>when</em> it fires for your trade, never <em>who</em> gets asked.
        </p>
      </section>

      {/* Seasonality */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <h2 className="text-3xl font-heading font-bold md:text-4xl">Seasonality</h2>
          <p className="mt-3 text-body-text">
            Your review volume is going to follow your job volume. Worth knowing so a slow month
            doesn&apos;t read as a broken system.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {industry.seasonality.map((season) => (
              <div
                key={season}
                className="rounded-xl border-2 border-ink bg-white p-4 hard-shadow-sm"
              >
                <p className="text-sm font-semibold text-ink">{season}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center md:px-8">
        <h2 className="text-3xl font-heading font-bold md:text-4xl">
          What results look like for {industry.pluralLabel.toLowerCase()}
        </h2>
        <div className="mt-8 rounded-2xl border-2 border-dashed border-ink/40 bg-white/60 p-10">
          <p className="font-heading font-bold text-ink">[NEEDS REAL DATA]</p>
          <p className="mt-2 text-sm text-body-text">
            A real case study or client quote from a {industry.name.toLowerCase()} business goes
            here once we have one with permission to publish. We don&apos;t borrow numbers from
            another trade and relabel them.
          </p>
        </div>
      </section>

      {/* Sibling industries */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <h2 className="text-2xl font-heading font-bold md:text-3xl">
            Run more than one trade?
          </h2>
          <p className="mt-2 text-body-text">
            Plenty of shops do. Here&apos;s how the timing changes for the trades closest to
            yours.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {siblings.map((sib) => (
              <Link
                key={sib.slug}
                href={`/industries/${sib.slug}`}
                className="group rounded-2xl border-2 border-ink bg-white p-5 hard-shadow-sm transition-transform hover:-translate-y-1"
              >
                <p className="font-heading font-bold">{sib.h1}</p>
                <span className="mt-2 inline-block text-sm font-semibold text-primary group-hover:underline">
                  See the {sib.name.toLowerCase()} page →
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-6">
            <Link
              href="/industries"
              className="text-sm font-semibold text-primary hover:underline"
            >
              See all industries →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16 md:px-8">
        <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">
          {industry.name} Review Automation FAQ
        </h2>
        <div className="mt-10">
          <FAQAccordion
            items={[
              ...industry.faq,
              {
                q: "Do you only ask customers you think will leave a good review?",
                a: "No. Every completed job gets the same request pointed at the same public review page. Screening customers first is review gating, which violates Google's policies and the FTC's rule on consumer reviews.",
              },
            ]}
          />
        </div>
        <div className="mt-6 text-center">
          <Link href="/faq" className="text-sm font-semibold text-primary hover:underline">
            See all FAQs →
          </Link>
        </div>
      </section>

      <ConversionLadder
        formHeading={`Tell us how your ${industry.name.toLowerCase()} jobs close out.`}
      />

      <FinalCTA
        headline={`Every ${industry.name.toLowerCase()} job you finish is a review you're not getting.`}
        subhead="Book a demo and we'll map the request timing to how your jobs actually run."
      />
    </>
  );
}
