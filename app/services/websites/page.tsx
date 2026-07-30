import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTA from "@/components/FinalCTA";
import ConversionLadder from "@/components/ConversionLadder";
import JsonLd from "@/components/JsonLd";
import { faqPageSchema, serviceSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Websites for Home Service Businesses",
  description:
    "Websites built to book jobs for home service businesses. Fast on a job-site phone connection, click-to-call on every page, and aligned with your Google Business Profile.",
  alternates: { canonical: `${siteConfig.url}/services/websites` },
};

const included = [
  {
    title: "Pages built around what you sell",
    body: "A page per service you actually want to book, matching how customers search, instead of one vague services page trying to cover everything.",
  },
  {
    title: "Speed",
    body: "Fast on a phone with one bar in a driveway. A site that takes eight seconds to load has already lost the call.",
  },
  {
    title: "Mobile first",
    body: "Most of your traffic is someone standing next to the problem, holding a phone. That's the screen we design for first.",
  },
  {
    title: "Click-to-call and short forms",
    body: "Phone number tappable on every page. Forms short enough to finish one-handed: name, phone, what's going on.",
  },
  {
    title: "Conversion tracking",
    body: "You'll know which pages produce calls and which ones don't, so decisions stop being guesses.",
  },
  {
    title: "Google Business Profile alignment",
    body: "Your services, categories, and service area on the site match what's on your profile, so you're not sending mixed signals.",
  },
];

const timeline = [
  { label: "Week 1", body: "Kickoff call, we collect your services, photos, and pricing approach." },
  { label: "Week 2", body: "First build is up on a staging link for you to poke holes in." },
  { label: "Week 3", body: "Revisions, tracking setup, Google Business Profile alignment." },
  { label: "Week 3–4", body: "Go live. DNS handled on our end so nothing goes dark." },
];

const whatWeNeed = [
  "The list of services you actually want to book more of",
  "Photos of your own work — real jobs beat stock every time",
  "How you want to handle pricing on the site (ranges, from-pricing, or quote-only)",
  "Access to your domain, or we'll help you get it",
  "Your Google Business Profile, so the site and the profile line up",
];

const pageFaqs = [
  {
    q: "How much does a website cost?",
    a: "It depends on how many service pages you need, so we quote it on the call rather than posting a number that's wrong for half the people reading it. Book a demo and you'll get a real figure, not a range designed to get you on the phone.",
  },
  {
    q: "How long does it take?",
    a: "Most sites go live in two to four weeks. The variable is almost always how fast we get your photos and service details back, not the build itself.",
  },
  {
    q: "Do I have to switch domains?",
    a: "No. We build on your existing domain if you have one, and handle the DNS work so the switchover doesn't take your site down.",
  },
  {
    q: "Do I own the site?",
    a: "Yes. It's your domain, your content, your photos. If you leave, the site is yours.",
  },
  {
    q: "Can I make edits myself?",
    a: "Yes, for text and photos. For structural changes, send us a note and we'll handle it, which is usually faster than fighting a page builder between jobs.",
  },
  {
    q: "Do I need review automation too?",
    a: "You don't need it, but they work better together. A site earns the click and a steady stream of honest reviews earns the trust that turns the click into a booked job. There's a discount when you run both.",
  },
];

export default function WebsitesPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Websites",
            description:
              "Websites for home service businesses, built to book jobs. Fast, mobile-first, with conversion tracking and Google Business Profile alignment.",
            url: `${siteConfig.url}/services/websites`,
          }),
          faqPageSchema(pageFaqs),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Services", href: "/services" },
          { name: "Websites", href: "/services/websites" },
        ]}
      />

      <PageHero
        eyebrow="Our second service"
        h1="Websites for Home Service Businesses"
        subhead="A site that books the job instead of just describing your business. Fast, mobile-first, and built around the work you actually want more of."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={siteConfig.demoLink} size="lg">
            Book a Demo
          </Button>
          <Button href="/services/review-automation" variant="outline" size="lg">
            See Review Automation
          </Button>
        </div>
      </PageHero>

      {/* The problem */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h2 className="text-3xl font-heading font-bold md:text-4xl">
            Most contractor sites are a digital business card.
          </h2>
          <div className="mt-5 space-y-4 text-body-text">
            <p>
              Logo at the top, a stock photo of a handshake, a paragraph about family values and
              25 years of experience, and a contact page three clicks deep. It looks fine. It
              doesn&apos;t ring the phone.
            </p>
            <p>
              The test isn&apos;t whether your site looks professional. It&apos;s whether someone
              standing in their driveway next to a dead AC unit can get from your homepage to a
              phone call in under ten seconds.
            </p>
            <p>
              A site that describes your business is a brochure. A site that books the job is a
              tool. We build the second one.
            </p>
          </div>
        </div>
      </section>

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

      {/* Timeline */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">Timeline</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {timeline.map((step) => (
              <div key={step.label} className="rounded-2xl border-2 border-ink bg-white p-6 hard-shadow-sm">
                <p className="font-heading font-bold text-primary">{step.label}</p>
                <p className="mt-2 text-sm text-body-text">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we need from you */}
      <section className="mx-auto max-w-3xl px-4 py-16 md:px-8">
        <h2 className="text-3xl font-heading font-bold md:text-4xl">What we need from you</h2>
        <p className="mt-3 text-body-text">
          Short list on purpose. The longer this list gets, the longer your site sits unbuilt.
        </p>
        <ul className="mt-6 space-y-3">
          {whatWeNeed.map((item) => (
            <li key={item} className="flex gap-3 rounded-xl border-2 border-ink bg-white p-4 hard-shadow-sm">
              <span className="font-bold text-primary">✓</span>
              <span className="text-sm text-body-text">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Before / after */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
          <h2 className="text-3xl font-heading font-bold md:text-4xl">Before &amp; After</h2>
          <div className="mt-8 rounded-2xl border-2 border-dashed border-ink/40 bg-white/60 p-10">
            <p className="font-heading font-bold text-ink">[NEEDS REAL DATA]</p>
            <p className="mt-2 text-sm text-body-text">
              Real before-and-after screenshots from client builds go here, with permission. We
              don&apos;t mock up fake examples and present them as work we&apos;ve done.
            </p>
          </div>
        </div>
      </section>

      {/* Pairs with review automation */}
      <section className="mx-auto max-w-3xl px-4 py-16 md:px-8">
        <h2 className="text-3xl font-heading font-bold md:text-4xl">
          How this pairs with review automation
        </h2>
        <div className="mt-5 space-y-4 text-body-text">
          <p>
            A good website with no reviews still asks a stranger to take a leap of faith on you.
            A site that shows real, recent reviews pulled straight from your Google profile
            answers the trust question before the visitor has to ask it.
          </p>
          <p>
            That&apos;s the whole reason we sell both. The site earns the click. A steady stream
            of honest reviews earns the job. Run them together and there&apos;s a discount on the
            Pro plan.
          </p>
        </div>
        <Button href="/services/review-automation" variant="outline" className="mt-6">
          See Review Automation
        </Button>
      </section>

      {/* Pricing block */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-8">
          <h2 className="text-3xl font-heading font-bold md:text-4xl">Website Pricing</h2>
          <p className="mt-4 text-body-text">
            Website builds are quoted per project, because a three-service shop and a
            twelve-service shop are not the same build. We&apos;d rather give you a real number on
            a 30-minute call than post a starting price that&apos;s wrong for most people reading
            it.
          </p>
          <p className="mt-3 text-sm text-muted">
            Review automation pricing is public and starts at $99/mo — see the{" "}
            <a href="/pricing" className="font-semibold text-primary underline">
              pricing page
            </a>
            .
          </p>
          <div className="mt-8">
            <Button href={siteConfig.demoLink} size="lg">
              Get a Quote on a Demo Call
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16 md:px-8">
        <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">Websites FAQ</h2>
        <div className="mt-10">
          <FAQAccordion items={pageFaqs} />
        </div>
      </section>

      <ConversionLadder />

      <FinalCTA
        headline="Your site should book jobs while you're on one."
        subhead="Book a demo and we'll walk through your current site together."
        secondaryLabel="Email the founder directly"
        secondaryHref={`mailto:${siteConfig.founderEmail}`}
      />
    </>
  );
}
