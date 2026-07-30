import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageHero from "@/components/PageHero";
import PricingTiers from "@/components/PricingTiers";
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTA from "@/components/FinalCTA";
import ConversionLadder from "@/components/ConversionLadder";
import JsonLd from "@/components/JsonLd";
import { pricingNotes, pricingTiers } from "@/lib/pricing-data";
import { faqPageSchema, softwareApplicationSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Pricing: Review Automation for Home Service Businesses",
  description:
    "Review automation pricing for home service businesses: $99, $179, or $279 a month, with a free 2-week trial, no setup fee, and no long-term contract.",
  alternates: { canonical: `${siteConfig.url}/pricing` },
};

const pageFaqs = [
  {
    q: "How does billing work?",
    a: "You pick monthly or annual at signup. The free 2-week trial runs before your first charge, so you see real requests going out before you pay anything.",
  },
  {
    q: "Can I cancel any time?",
    a: "Yes. There's no long-term contract. Cancel from your dashboard and you won't be billed again. We don't do cancellation phone calls designed to talk you out of it.",
  },
  {
    q: "Is there a setup fee?",
    a: "No. Setup is included, and most accounts are live the same afternoon.",
  },
  {
    q: "What happens to my data if I cancel?",
    a: "Your reviews, your Google Business Profile, and your customer list stay yours. They were never ours. We delete your data from our systems on request. The full process is in our Privacy Policy.",
  },
  {
    q: "Do I own my Google Business Profile?",
    a: "Yes, always. We connect to it to send requests and draft replies. We never take ownership, and you can disconnect us any time without asking permission.",
  },
  {
    q: "What if I want to switch plans?",
    a: "Move up or down whenever. The change takes effect on your next billing date, prorated.",
  },
  {
    q: "Why is this cheaper than the big platforms?",
    a: "Lower overhead and a narrower product. We do review automation and websites for home service businesses. We're not paying for a national sales team or a feature list built for enterprise franchises you'll never use.",
  },
];

const alternatives = [
  {
    name: "RaveSeek",
    price: "$99–$279/mo",
    contract: "None",
    note: "Free 2-week trial, live in an afternoon",
    us: true,
  },
  {
    name: "Enterprise reputation platforms",
    price: "Often $300–$600+/mo",
    contract: "Commonly 12 months",
    note: "Built for multi-location franchises",
  },
  {
    name: "All-in-one marketing agencies",
    price: "$1,000+/mo retainers",
    contract: "Commonly 6–12 months",
    note: "Reviews are one line item among many",
  },
  {
    name: "Doing it yourself",
    price: "$0",
    contract: "None",
    note: "Free until you count the jobs you forget to ask about",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          softwareApplicationSchema({
            name: "RaveSeek Review Automation",
            description:
              "Automated review collection for home service businesses, with a free 2-week trial and no long-term contract.",
            offers: pricingTiers.flatMap((t) => [
              { name: `${t.name} (monthly)`, price: t.monthlyPrice, priceCurrency: "USD" },
              {
                name: `${t.name} (annual, per month)`,
                price: t.annualMonthlyPrice,
                priceCurrency: "USD",
              },
            ]),
          }),
          faqPageSchema(pageFaqs),
        ]}
      />
      <Breadcrumbs items={[{ name: "Pricing", href: "/pricing" }]} />

      <PageHero
        eyebrow="No contracts, no hidden fees"
        h1="Pricing"
        subhead="Every plan starts with a free 2-week trial, because you deserve to see results before you pay for them. No setup fee. No long-term contract. Cancel from the dashboard whenever you want."
      />

      <section className="mx-auto max-w-6xl px-4 pb-16 md:px-8">
        <PricingTiers />
      </section>

      {/* Websites line item */}
      <section className="border-y-2 border-ink bg-accent-tint py-14">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-8">
          <h2 className="text-2xl font-heading font-bold md:text-3xl">
            Websites are priced separately
          </h2>
          <p className="mt-3 text-body-text">
            Website builds are quoted per project, because a three-service shop and a
            twelve-service shop are not the same job. You&apos;ll get a real number on a
            30-minute call instead of a starting price that&apos;s wrong for most people reading
            it. Run a website alongside review automation and there&apos;s a discount on the Pro
            plan.
          </p>
        </div>
      </section>

      {/* What's not included */}
      <section className="mx-auto max-w-3xl px-4 py-16 md:px-8">
        <h2 className="text-3xl font-heading font-bold md:text-4xl">
          What&apos;s not included
        </h2>
        <p className="mt-4 text-body-text">{pricingNotes.notIncluded}</p>
        <p className="mt-4 text-body-text">
          Worth saying plainly: no plan at any price gets you review filtering, review gating, or
          negative reviews suppressed. We don&apos;t sell that at any tier because it violates
          Google&apos;s policies and the FTC&apos;s rule on consumer reviews, and it puts your
          profile at risk.
        </p>
      </section>

      {/* ROI framing */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h2 className="text-3xl font-heading font-bold md:text-4xl">
            Run the math on one job
          </h2>
          <div className="mt-5 space-y-4 text-body-text">
            <p>
              You know your average ticket better than we do. Take it and put it next to $99 a
              month.
            </p>
            <p>
              For most home service businesses, one recovered job covers the plan for the month,
              and a lot of trades clear it with a single call. An HVAC install or a re-roof
              clears a year of it.
            </p>
            <p>
              We&apos;re not going to put a fake multiplier on this page or promise you a
              specific number of extra calls. The honest version: if better placement in the map
              pack and a visibly active review profile are worth one extra job a month to you,
              the math works. If they&apos;re not, it doesn&apos;t, and you should skip it.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison against named alternatives by price point */}
      <section className="mx-auto max-w-5xl px-4 py-16 md:px-8">
        <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">
          How That Compares
        </h2>
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse overflow-hidden rounded-2xl border-2 border-ink hard-shadow">
            <thead>
              <tr className="bg-accent text-white">
                <th className="p-4 text-left font-heading text-sm">Option</th>
                <th className="p-4 text-left font-heading text-sm">Typical price</th>
                <th className="p-4 text-left font-heading text-sm">Contract</th>
                <th className="p-4 text-left font-heading text-sm">Notes</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {alternatives.map((alt) => (
                <tr key={alt.name} className={alt.us ? "bg-primary-tint" : "bg-white"}>
                  <td className="border-t border-ink/10 p-4 text-sm font-semibold text-ink">
                    {alt.name}
                  </td>
                  <td className="border-t border-ink/10 p-4 text-sm">{alt.price}</td>
                  <td className="border-t border-ink/10 p-4 text-sm">{alt.contract}</td>
                  <td className="border-t border-ink/10 p-4 text-sm text-body-text">{alt.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-center text-xs text-muted">
          Competitor pricing reflects publicly advertised ranges for the category and varies by
          vendor and location. Check current pricing with any vendor directly.
        </p>
      </section>

      {/* FAQ */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">
            Pricing &amp; Billing FAQ
          </h2>
          <div className="mt-10">
            <FAQAccordion items={pageFaqs} />
          </div>
        </div>
      </section>

      <ConversionLadder formHeading="Want to talk through which plan fits?" />

      <FinalCTA
        headline="Start with the free 2-week trial."
        subhead="See real requests go out before you pay anything."
      />
    </>
  );
}
