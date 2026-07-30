import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import LeadForm from "@/components/LeadForm";
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTA from "@/components/FinalCTA";
import JsonLd from "@/components/JsonLd";
import { faqPageSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Book a Demo: Talk to RaveSeek",
  description:
    "Book a 30-minute demo of RaveSeek review automation, call 623-236-4745, or send a short message. No page on this site is gated behind a form.",
  alternates: { canonical: `${siteConfig.url}/contact` },
};

const pageFaqs = [
  {
    q: "How long is the call?",
    a: "30 minutes, and it usually runs shorter. We're not going to hold you past the point where you know whether this is a fit.",
  },
  {
    q: "What happens on the call?",
    a: "We pull up your Google Business Profile together and look at where you actually stand. Then we walk through how the request timing would work for your trade, and you get a real price. That's it.",
  },
  {
    q: "Is it a sales pitch?",
    a: "It's a demo, so yes, we'd like your business. But if your work isn't ready for more visibility, or the math doesn't clear for your ticket size, we'll say so on the call. Selling you something you'll cancel in two months is worse for us than not selling you at all.",
  },
  {
    q: "Do I need anything ready?",
    a: "No prep required. It helps if you know roughly how many jobs you complete in a month and how you currently track when one's done.",
  },
  {
    q: "Can I skip the call and just start?",
    a: "Yes. Grab a spot on the calendar and say so, or email us and we'll get your free 2-week trial set up without the walkthrough.",
  },
  {
    q: "What if I just have one quick question?",
    a: `Call ${siteConfig.phone} or use the form below. You don't have to book a meeting to ask a question.`,
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={faqPageSchema(pageFaqs)} />
      <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />
      <PageHero
        eyebrow="30 minutes, no pressure"
        h1="Book a Demo"
        subhead="We'll look at your Google profile together and I'll tell you straight whether this is worth it for your shop."
      />

      {/* Calendar embed as focal point */}
      <section className="mx-auto max-w-5xl px-4 pb-16 md:px-8">
        <div className="overflow-hidden rounded-2xl border-2 border-ink bg-white hard-shadow">
          <iframe
            src={`${siteConfig.demoLink}?embed_domain=raveseek.com&embed_type=Inline&hide_gdpr_banner=1`}
            title="Book a 30-minute demo with RaveSeek"
            className="h-[700px] w-full border-0"
            loading="lazy"
          />
        </div>
        <p className="mt-4 text-center text-sm text-muted">
          Calendar not loading?{" "}
          <a
            href={siteConfig.demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline"
          >
            Open the booking page directly
          </a>
          .
        </p>
      </section>

      {/* What happens on the call */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">
            What Happens on the Call
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                min: "First 10 min",
                body: "We pull up your Google Business Profile and look at where you actually stand against the shops you compete with.",
              },
              {
                min: "Next 10 min",
                body: "We walk through how the request timing would work for your trade and your job flow, specifically.",
              },
              {
                min: "Last 10 min",
                body: "A real price, and a straight answer on whether the math clears for your average ticket.",
              },
            ].map((step) => (
              <div key={step.min} className="rounded-2xl border-2 border-ink bg-white p-6 hard-shadow-sm">
                <p className="font-heading font-bold text-primary">{step.min}</p>
                <p className="mt-2 text-sm text-body-text">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact methods + form */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-heading font-bold md:text-4xl">
              Or just get in touch
            </h2>
            <p className="mt-3 text-body-text">
              You don&apos;t have to book a meeting to ask a question. Nothing on this site is
              locked behind a form.
            </p>
            <div className="mt-8 space-y-4">
              <a
                href={siteConfig.phoneHref}
                className="tap-target flex items-center gap-4 rounded-2xl border-2 border-ink bg-white p-5 hard-shadow-sm hover:bg-primary-tint"
              >
                <span className="text-2xl" aria-hidden="true">
                  📞
                </span>
                <span>
                  <span className="block font-heading font-bold">Call or text</span>
                  <span className="text-sm text-body-text">{siteConfig.phone}</span>
                </span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="tap-target flex items-center gap-4 rounded-2xl border-2 border-ink bg-white p-5 hard-shadow-sm hover:bg-primary-tint"
              >
                <span className="text-2xl" aria-hidden="true">
                  ✉️
                </span>
                <span>
                  <span className="block font-heading font-bold">General email</span>
                  <span className="text-sm text-body-text">{siteConfig.email}</span>
                </span>
              </a>
              <a
                href={`mailto:${siteConfig.founderEmail}`}
                className="tap-target flex items-center gap-4 rounded-2xl border-2 border-ink bg-white p-5 hard-shadow-sm hover:bg-primary-tint"
              >
                <span className="text-2xl" aria-hidden="true">
                  👋
                </span>
                <span>
                  <span className="block font-heading font-bold">Email the founder directly</span>
                  <span className="text-sm text-body-text">{siteConfig.founderEmail}</span>
                </span>
              </a>
            </div>
            <div className="mt-8">
              <Button href={siteConfig.demoLink} size="lg">
                Book a Demo
              </Button>
            </div>
          </div>
          <div>
            <LeadForm
              heading="Won't book a call? Use this instead."
              subheading="Tell us what's going on and we'll reply personally, usually the same day."
            />
          </div>
        </div>
      </section>

      {/* FAQ about the demo */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">
            About the Demo
          </h2>
          <div className="mt-10">
            <FAQAccordion items={pageFaqs} />
          </div>
        </div>
      </section>

      <FinalCTA
        headline="Pick a time that works between jobs."
        subhead="Early mornings and evenings are on the calendar too."
        secondaryLabel={`Call ${siteConfig.phone}`}
        secondaryHref={siteConfig.phoneHref}
      />
    </>
  );
}
