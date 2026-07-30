import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import HowItWorks from "@/components/HowItWorks";
import IndustriesGrid from "@/components/IndustriesGrid";
import PricingTiers from "@/components/PricingTiers";
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTA from "@/components/FinalCTA";
import ConversionLadder from "@/components/ConversionLadder";
import JsonLd from "@/components/JsonLd";
import { faqPageSchema, serviceSchema, softwareApplicationSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";
import { pricingTiers } from "@/lib/pricing-data";

export const metadata: Metadata = {
  title: "Review Automation for Home Service Businesses",
  description:
    "Automated review collection for home service businesses. Every completed job gets asked by text and email, with follow-ups, reply drafting, and timing built for your trade.",
  alternates: { canonical: `${siteConfig.url}/services/review-automation` },
};

const included = [
  {
    title: "Request sequences",
    body: "Text and email requests written for your trade and approved by you before a single one goes out.",
  },
  {
    title: "Timing logic",
    body: "The request fires when the job is actually done from the customer's side, not when the invoice posts. Different trades get different timing.",
  },
  {
    title: "Follow-up",
    body: "One polite nudge a few days later for customers who didn't respond the first time. Not a barrage.",
  },
  {
    title: "Reply drafting",
    body: "AI drafts a reply to every review that comes in, good or bad. You approve or edit before it posts.",
  },
  {
    title: "Review reactivation",
    body: "Past completed jobs that never got asked can be worked through in a controlled batch instead of all at once.",
  },
  {
    title: "Reporting",
    body: "A simple monthly view: requests sent, reviews received, response rate. No dashboard you need training to read.",
  },
];

const integrations = [
  "Google Business Profile (required)",
  "Zapier",
  "Direct CRM integration",
  "A plain text or simple form, if you don't run software",
];

const pageFaqs = [
  {
    q: "Do you ask every customer, or only the ones likely to be happy?",
    a: "Every completed customer, same request, same public review link. Selectively asking only the customers you expect to be happy is called review gating, and it violates both Google's policies and the FTC's rule on consumer reviews. We don't do it and we won't build it for you.",
  },
  {
    q: "Can you keep bad reviews from being posted?",
    a: "No. Nobody can, legitimately, and any vendor telling you otherwise is describing something that will get your profile penalized. If a review breaks Google's own content policies you can flag it with Google directly. That's the only real path.",
  },
  {
    q: "How long does setup take?",
    a: "Most accounts are live the same afternoon. Connect your Google Business Profile, approve the message copy, tell us how you'll signal that a job is complete. That's the whole list.",
  },
  {
    q: "What if I already ask customers myself?",
    a: "Then you already know it works when you remember to do it. This is the same ask, running every time instead of on the days you have the bandwidth.",
  },
  {
    q: "Do I need a CRM for this to work?",
    a: "No. Plenty of our customers mark a job complete with a text. If you do run a CRM, we'll connect to it so the trigger is automatic.",
  },
  {
    q: "What happens to my customer list?",
    a: "It stays yours. We process it to send requests on your behalf and we delete it on request. The full detail is in our Privacy Policy.",
  },
];

export default function ReviewAutomationPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Review Automation",
            description:
              "Automated review collection for home service businesses. Every completed job gets asked by text and email.",
            url: `${siteConfig.url}/services/review-automation`,
          }),
          softwareApplicationSchema({
            name: "RaveSeek Review Automation",
            description:
              "Automated review request software for home service businesses, with timing logic, follow-ups, and reply drafting.",
            offers: pricingTiers.map((t) => ({
              name: t.name,
              price: t.monthlyPrice,
              priceCurrency: "USD",
            })),
          }),
          faqPageSchema(pageFaqs),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Services", href: "/services" },
          { name: "Review Automation", href: "/services/review-automation" },
        ]}
      />

      <PageHero
        eyebrow="Our primary service"
        h1="Review Automation for Home Service Businesses"
        subhead="Every completed job gets asked for an honest review. Automatically, on timing that fits your trade, without anyone on your team having to remember."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={siteConfig.demoLink} size="lg">
            Book a Demo
          </Button>
          <Button href="/pricing" variant="outline" size="lg">
            See Pricing
          </Button>
        </div>
      </PageHero>

      {/* The problem */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h2 className="text-3xl font-heading font-bold md:text-4xl">
            The work is good. The proof is missing.
          </h2>
          <div className="mt-5 space-y-4 text-body-text">
            <p>
              You finish jobs every week that people are genuinely happy with. Then you look at
              your Google profile and there are eleven reviews, four of them from 2023.
            </p>
            <p>
              It&apos;s not a quality problem. It&apos;s that asking is the first thing to fall off
              when you&apos;re running a truck, quoting the next job, and chasing an invoice. The
              customer would have left a review. Nobody asked.
            </p>
            <p>
              Meanwhile the shop across town with 200 reviews shows up above you in the map pack
              on every search, because review volume and recency are ranking signals whether you
              like it or not.
            </p>
          </div>
        </div>
      </section>

      <HowItWorks heading="How Review Automation Works" />

      {/* What's included */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">
          What&apos;s Included
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {included.map((item) => (
            <div key={item.title} className="rounded-2xl border-2 border-ink bg-white p-6 hard-shadow-sm">
              <h3 className="font-heading text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-body-text">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Integrations + setup */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 md:px-8">
          <div>
            <h2 className="text-2xl font-heading font-bold md:text-3xl">What it works with</h2>
            <ul className="mt-5 space-y-2 text-body-text">
              {integrations.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-primary font-bold">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-heading font-bold md:text-3xl">
              What setup actually looks like
            </h2>
            <ol className="mt-5 space-y-3 text-body-text">
              <li>
                <span className="font-semibold text-ink">One afternoon.</span> Not a two-week
                onboarding queue.
              </li>
              <li>
                <span className="font-semibold text-ink">You connect your Google profile.</span>{" "}
                Five minutes. You keep ownership of it, always.
              </li>
              <li>
                <span className="font-semibold text-ink">You approve the message copy.</span>{" "}
                Written for your trade, in your voice, before anything sends.
              </li>
              <li>
                <span className="font-semibold text-ink">We wire up the job-complete trigger.</span>{" "}
                Through your CRM, Zapier, or a text.
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Compliance as a selling point */}
      <section className="mx-auto max-w-3xl px-4 py-16 md:px-8">
        <h2 className="text-3xl font-heading font-bold md:text-4xl">
          We ask everyone. That&apos;s the whole trick.
        </h2>
        <div className="mt-5 space-y-4 text-body-text">
          <p>
            Some vendors in this space will hint that they can screen customers first, catch the
            unhappy ones, and route them somewhere private. That&apos;s called review gating.
            It violates Google&apos;s policies and the FTC&apos;s rule on consumer reviews, and
            it puts your profile at risk, not theirs.
          </p>
          <p>
            We send the same request to every completed customer, pointed at the same public
            review page. No screening, no filtering, no side door.
          </p>
          <p>
            Here&apos;s the part nobody selling gating wants to say out loud: asking everyone is
            also just better math. Most owners only get around to asking the customers they&apos;re
            already sure about, which is a handful a month. Ask every completed job and you get a
            far bigger, honest sample — and an honest sample of good work reads better than a
            curated one, because it looks like what it is.
          </p>
        </div>
      </section>

      {/* Results */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
          <h2 className="text-3xl font-heading font-bold md:text-4xl">Results</h2>
          <div className="mt-8 rounded-2xl border-2 border-dashed border-ink/40 bg-white/60 p-10">
            <p className="font-heading font-bold text-ink">[NEEDS REAL DATA]</p>
            <p className="mt-2 text-sm text-body-text">
              Real performance numbers go here once we have them: requests sent, review rate on
              completed jobs, median first-response time. We don&apos;t publish estimates or
              industry averages dressed up as our own results.
            </p>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">
          Trades This Fits
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-body-text">
          The timing logic is different for each of these, because the job flow is different.
        </p>
        <div className="mt-10">
          <IndustriesGrid />
        </div>
      </section>

      {/* Pricing */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">Pricing</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-body-text">
            Every plan starts with a free 2-week trial. No setup fee, no long-term contract.
          </p>
          <div className="mt-10">
            <PricingTiers />
          </div>
          <div className="mt-8 text-center">
            <Link href="/pricing" className="text-sm font-semibold text-primary hover:underline">
              Full pricing details, including what&apos;s not included →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16 md:px-8">
        <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">
          Review Automation FAQ
        </h2>
        <div className="mt-10">
          <FAQAccordion items={pageFaqs} />
        </div>
      </section>

      <ConversionLadder />

      <FinalCTA
        headline="Every job you finished this week could have been a review."
        subhead="Book a demo and we'll look at your Google profile together."
        secondaryLabel="See how the Websites service pairs with this"
        secondaryHref="/services/websites"
      />
    </>
  );
}
