import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageHero from "@/components/PageHero";
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTA from "@/components/FinalCTA";
import ConversionLadder from "@/components/ConversionLadder";
import JsonLd from "@/components/JsonLd";
import { faqs, faqsByCategory } from "@/lib/faq-data";
import { faqPageSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "FAQ: Review Automation & Websites for Home Service Businesses",
  description:
    "Straight answers on setup, review automation, websites, pricing, Google's review policies, and integrations. Including the compliance questions most vendors dodge.",
  alternates: { canonical: `${siteConfig.url}/faq` },
};

export default function FAQPage() {
  const grouped = faqsByCategory();

  return (
    <>
      <JsonLd data={faqPageSchema(faqs.map((f) => ({ q: f.q, a: f.a })))} />
      <Breadcrumbs items={[{ name: "FAQ", href: "/faq" }]} />
      <PageHero
        eyebrow="Straight answers"
        h1="Frequently Asked Questions"
        subhead="Including the compliance questions most vendors in this category talk around. Those are grouped together below, answered plainly."
      />

      <section className="mx-auto max-w-3xl px-4 pb-8 md:px-8">
        <div className="rounded-2xl border-2 border-ink bg-white p-6 hard-shadow-sm">
          <p className="font-heading font-bold">Jump to a section</p>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            {grouped.map(({ category }) => (
              <li key={category}>
                <a
                  href={`#${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="text-primary hover:underline"
                >
                  {category}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl space-y-14 px-4 py-8 md:px-8">
        {grouped.map(({ category, items }) => (
          <div
            key={category}
            id={category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
            className="scroll-mt-24"
          >
            <h2 className="text-2xl font-heading font-bold md:text-3xl">{category}</h2>
            <div className="mt-6">
              <FAQAccordion items={items.map((i) => ({ q: i.q, a: i.a }))} />
            </div>
          </div>
        ))}
      </section>

      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h2 className="text-2xl font-heading font-bold md:text-3xl">
            One more time on the compliance question
          </h2>
          <div className="mt-4 space-y-4 text-body-text">
            <p>
              Because it&apos;s the thing people are most often quietly sold: no legitimate vendor
              can screen your customers before they review you, route the unhappy ones to a
              private form, or make negative reviews less likely. That practice is review gating,
              and it violates both Google&apos;s policies and the FTC&apos;s rule on consumer
              reviews.
            </p>
            <p>
              If a competitor&apos;s pitch includes any version of &ldquo;we catch the bad ones
              first,&rdquo; understand what you&apos;re buying: the enforcement risk lands on your
              Google profile, not on their software.
            </p>
            <p>
              What we sell instead is speed, consistency, and volume of honest reviews. Every
              completed customer gets asked. That&apos;s the entire mechanism, and it&apos;s
              enough.
            </p>
            <p>
              Full detail on how we handle text messaging consent is on the{" "}
              <Link href="/sms-terms" className="font-semibold text-primary underline">
                SMS Terms &amp; Conditions
              </Link>{" "}
              page, and data handling is in the{" "}
              <Link href="/privacy" className="font-semibold text-primary underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <ConversionLadder formHeading="Question we didn't answer here?" />

      <FinalCTA
        headline="Still have questions? Ask them live."
        subhead="30-minute call, straight answers, no obligation."
        secondaryLabel={`Call ${siteConfig.phone}`}
        secondaryHref={siteConfig.phoneHref}
      />
    </>
  );
}
