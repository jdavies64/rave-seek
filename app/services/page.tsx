import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageHero from "@/components/PageHero";
import ServicesGrid from "@/components/ServicesGrid";
import HowItWorks from "@/components/HowItWorks";
import ComparisonTable from "@/components/ComparisonTable";
import TestimonialWall from "@/components/TestimonialWall";
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTA from "@/components/FinalCTA";
import JsonLd from "@/components/JsonLd";
import { faqs } from "@/lib/faq-data";
import { faqPageSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Services — Review Automation & Websites for Home Service Businesses",
  description:
    "Two services for home service businesses: automated review collection that asks every completed customer, and websites built to book jobs. See what each includes.",
  alternates: { canonical: `${siteConfig.url}/services` },
};

const pageFaqs = faqs
  .filter((f) =>
    ["getting-started-1", "review-automation-1", "websites-2", "compliance-2", "integrations-1"].includes(
      f.id
    )
  )
  .map((f) => ({ q: f.q, a: f.a }));

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={faqPageSchema(pageFaqs)} />
      <Breadcrumbs items={[{ name: "Services", href: "/services" }]} />
      <PageHero
        eyebrow="Two things, done well"
        h1="Services for Home Service Businesses"
        subhead="We do two things: get every completed job asked for a review, and build websites that book work instead of just describing it. That's it. No 40-item service menu."
      />

      <section className="mx-auto max-w-6xl px-4 pb-8 md:px-8">
        <ServicesGrid />
      </section>

      <HowItWorks />
      <ComparisonTable />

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

      <section className="mx-auto max-w-3xl px-4 py-16 md:px-8">
        <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">
          Questions About Our Services
        </h2>
        <div className="mt-10">
          <FAQAccordion items={pageFaqs} />
        </div>
      </section>

      <FinalCTA
        headline="Not sure which one you need?"
        subhead="Book a demo and I'll tell you straight. Most shops start with review automation."
      />
    </>
  );
}
