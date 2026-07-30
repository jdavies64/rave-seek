import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import TestimonialWall from "@/components/TestimonialWall";
import FinalCTA from "@/components/FinalCTA";
import { siteConfig } from "@/lib/site-config";
import { proofMetrics } from "@/lib/proof-metrics-data";

export const metadata: Metadata = {
  title: "About RaveSeek: Built by an Operator, Not an Agency",
  description:
    "RaveSeek was built by a cost analyst with a finance degree who got tired of watching good local businesses lose work to shops with more reviews. Here's the whole story.",
  alternates: { canonical: `${siteConfig.url}/about` },
};

const values = [
  {
    title: "Say the real number",
    body: "Specific beats impressive. If we don't have a number yet, we say we don't have it instead of borrowing an industry average and calling it ours.",
  },
  {
    title: "Ask everybody",
    body: "Every completed customer gets the same request. No screening, no gating, no side door for the ones we're nervous about.",
  },
  {
    title: "Earn the month",
    body: "No long-term contract, ever. If we stop being worth $99 a month, you should be able to leave that afternoon without a phone call.",
  },
  {
    title: "Answer the phone",
    body: "You get a person, usually the founder. Not a ticket queue and a 48-hour first response.",
  },
];

const notForYou = [
  {
    headline: "You want negative reviews to disappear.",
    body: "We can't do it and we won't pretend to. If that's the pitch you're shopping for, someone will sell it to you, and it will put your Google profile at risk instead of theirs.",
  },
  {
    headline: "You only want your happiest customers asked.",
    body: "That's review gating. It violates Google's policies and the FTC's rule on consumer reviews. It's also the one thing we're least willing to bend on, so this would be a bad fit from day one.",
  },
  {
    headline: "Your work isn't good yet.",
    body: "This system makes your reputation more visible. If the reviews coming back would be honestly bad, more visibility is the last thing you want. Fix the work first, then call us. We'll say the same thing on the demo.",
  },
  {
    headline: "You want a full-service marketing agency.",
    body: "We do two things: reviews and websites. No paid ads, no social media management, no branding decks. If you want one vendor for everything, we're not it.",
  },
  {
    headline: "You want to hand it off and never look at it.",
    body: "Setup takes an afternoon of your attention, and you approve the message copy before anything sends. It's not much, but it isn't zero.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "About", href: "/about" }]} />
      <PageHero
        eyebrow="Who's behind this"
        h1="Built by an operator, not an agency."
        subhead="RaveSeek is run by one person who does the work, answers the phone, and uses this system on real businesses in his own community."
      />

      {/* Founder story at full length */}
      <section className="mx-auto max-w-3xl px-4 pb-16 md:px-8">
        <div className="space-y-5 text-lg text-body-text">
          <h2 className="text-3xl font-heading font-bold md:text-4xl">
            A cost analyst walks into the home services business
          </h2>
          <p>
            I&apos;m Jackson. By day I&apos;m a cost analyst with a finance degree, which is a
            long way of saying I get paid to find the gap between what something looks like on
            paper and what it actually costs in practice.
          </p>
          <p>
            That habit is hard to switch off. And once you have it, you start noticing that the
            local businesses around you, the ones doing genuinely good work, the ones your
            neighbors recommend by name, are getting beaten online by shops nobody in town
            actually likes.
          </p>
          <p>
            It bothered me more than it probably should have. So I started looking at it the way I
            look at a cost variance: where&apos;s the leak?
          </p>

          <h2 className="pt-6 text-3xl font-heading font-bold md:text-4xl">
            The leak wasn&apos;t the work. It was the asking.
          </h2>
          <p>
            Here&apos;s what I found, over and over. A crew finishes a job. The customer is
            genuinely happy. Happy enough that if a review link showed up on their phone that
            evening, they&apos;d have tapped it and left four sentences of praise without
            thinking twice.
          </p>
          <p>
            Nobody sent the link. Not because the owner didn&apos;t know reviews mattered. Because
            it&apos;s 6:40pm, the truck isn&apos;t unloaded, there&apos;s a quote due tomorrow, an
            invoice that hasn&apos;t been chased, and asking for a review is the single easiest
            thing on that list to push to next week.
          </p>
          <p>
            Next week it doesn&apos;t happen either. Multiply that by every job for three years
            and you get the thing I kept seeing: a business with hundreds of satisfied customers
            and eleven reviews, four of them stale, sitting below a competitor with 200 and a
            worse crew.
          </p>
          <p className="font-semibold text-ink">
            That gap isn&apos;t a quality problem. It&apos;s a systems problem. And systems
            problems are fixable.
          </p>

          <h2 className="pt-6 text-3xl font-heading font-bold md:text-4xl">
            So I built the thing I&apos;d want if it were my truck
          </h2>
          <p>
            RaveSeek is the answer to one question: what if the ask just happened, every single
            time, without anyone having to remember at 6:40pm?
          </p>
          <p>
            Not a dashboard you need training to read. Not a twelve-week onboarding. Connect your
            Google profile, approve the wording, tell us how you signal a job is done. Live that
            afternoon.
          </p>
          <p>
            And critically: it asks <em>everyone</em>. Not the customers I think will be nice.
            Everyone who had a job completed, same message, same public review link. Partly
            because screening customers is against Google&apos;s policies and the FTC&apos;s rule
            on consumer reviews, and I&apos;m not putting a client&apos;s profile at risk to make
            a number look better.
          </p>
          <p>
            Mostly, though, because it&apos;s better math. Ask everyone and you get a real sample
            of your work instead of a curated one, and a real sample of good work reads better
            than a curated one anyway, because it reads like what it is.
          </p>

          <h2 className="pt-6 text-3xl font-heading font-bold md:text-4xl">
            Why the finance background actually matters here
          </h2>
          <p>
            Two things come out of it. First, I don&apos;t oversell. You will not find a number on
            this website that I can&apos;t source, which is why several sections of this site
            currently say <span className="font-semibold text-ink">[NEEDS REAL DATA]</span>{" "}
            instead of a testimonial I wrote myself. That&apos;s deliberate, and it stays that way
            until real clients give me real results and permission to publish them.
          </p>
          <p>
            Second, I price like someone who has read a P&amp;L. $99 a month, a free two-week
            trial, no setup fee, no annual contract. If one recovered job a month doesn&apos;t
            cover it for you, the honest answer is that you shouldn&apos;t buy it, and I&apos;ll
            tell you that on the call rather than after you&apos;ve signed something.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="flex aspect-video items-center justify-center rounded-2xl border-2 border-ink bg-white p-6 text-center hard-shadow">
            <p className="text-sm text-muted">[Photo of real work: job in progress]</p>
          </div>
          <div className="flex aspect-video items-center justify-center rounded-2xl border-2 border-ink bg-white p-6 text-center hard-shadow">
            <p className="text-sm text-muted">[Photo of real work: before and after]</p>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">
            How We Operate
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border-2 border-ink bg-white p-6 hard-shadow-sm">
                <h3 className="font-heading text-lg font-bold">{v.title}</h3>
                <p className="mt-2 text-sm text-body-text">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats: real numbers only */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center md:px-8">
        <h2 className="text-3xl font-heading font-bold md:text-4xl">By the Numbers</h2>
        {proofMetrics.length === 0 ? (
          <div className="mt-8 rounded-2xl border-2 border-dashed border-ink/40 bg-white/60 p-10">
            <p className="font-heading font-bold text-ink">[NEEDS REAL DATA]</p>
            <p className="mx-auto mt-2 max-w-lg text-sm text-body-text">
              Reviews generated, clients served, median first-response time, review rate on
              completed jobs, months operating. These go up the moment they&apos;re real and
              verifiable, not before.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {proofMetrics.map((m) => (
              <div key={m.label} className="rounded-2xl border-2 border-ink bg-white p-6 hard-shadow-sm">
                <p className="font-heading text-3xl font-bold text-primary">{m.value}</p>
                <p className="mt-1 text-sm text-body-text">{m.label}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Who this is not for */}
      <section className="border-y-2 border-ink bg-accent-tint py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h2 className="text-3xl font-heading font-bold md:text-4xl">Who this is not for</h2>
          <p className="mt-3 text-body-text">
            A values list is easy to write. This part is more useful. If any of these is you,
            we&apos;re not a fit, and I&apos;d rather you find that out here than on a sales call.
          </p>
          <div className="mt-8 space-y-4">
            {notForYou.map((item) => (
              <div key={item.headline} className="rounded-2xl border-2 border-ink bg-white p-6 hard-shadow-sm">
                <h3 className="font-heading font-bold">{item.headline}</h3>
                <p className="mt-2 text-sm text-body-text">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-8">
        <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">
          What Clients Say
        </h2>
        <div className="mt-10">
          <TestimonialWall />
        </div>
      </section>

      {/* Final CTA with founder email offered directly */}
      <section className="border-y-2 border-ink bg-primary py-16">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-8">
          <h2 className="text-3xl font-heading font-bold text-white md:text-4xl">
            Want to talk to me directly?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/90">
            Email goes straight to me, not a shared inbox. If you&apos;d rather just book the
            30-minute call, that works too.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={`mailto:${siteConfig.founderEmail}`} variant="secondary" size="lg">
              {siteConfig.founderEmail}
            </Button>
            <Button
              href={siteConfig.demoLink}
              variant="outline"
              size="lg"
              className="!border-white !text-white hover:!bg-white/10"
            >
              Book a Demo
            </Button>
          </div>
        </div>
      </section>

      <FinalCTA
        headline="Reviews should show up on their own."
        subhead="That's the whole product. Book a demo and I'll show you how it runs."
        secondaryLabel="See pricing first"
        secondaryHref="/pricing"
      />
    </>
  );
}
