import Button from "./Button";
import LeadForm from "./LeadForm";
import { siteConfig } from "@/lib/site-config";

/**
 * The three-rung conversion ladder every page offers, in order:
 *  1. Book a demo (primary)
 *  2. Start now / self-serve — no self-serve flow exists yet, so this rung
 *     points at the demo link rather than a fake onboarding page.
 *     See SETUP_TODO.md.
 *  3. Low-commitment short form
 */
export default function ConversionLadder({
  formHeading,
  formSubheading,
}: {
  formHeading?: string;
  formSubheading?: string;
}) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 md:px-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-heading font-bold md:text-3xl">
            Three ways to get started
          </h2>
          <ol className="mt-6 space-y-5">
            <li className="rounded-2xl border-2 border-ink bg-white p-5 hard-shadow-sm">
              <p className="font-heading font-bold">1. Book a demo</p>
              <p className="mt-1 text-sm text-body-text">
                30 minutes. We look at your Google profile together and I tell you straight
                whether this is worth it for your shop.
              </p>
              <Button href={siteConfig.demoLink} className="mt-4">
                Book a Demo
              </Button>
            </li>
            <li className="rounded-2xl border-2 border-ink bg-white p-5 hard-shadow-sm">
              <p className="font-heading font-bold">2. Start your free 2-week trial</p>
              <p className="mt-1 text-sm text-body-text">
                Skip the pitch. We&apos;ll get you set up and you can watch real requests go out
                before you pay anything.
              </p>
              <Button
                href={siteConfig.onboardingLink ?? siteConfig.demoLink}
                variant="secondary"
                className="mt-4"
              >
                Start Getting Reviews
              </Button>
            </li>
            <li className="rounded-2xl border-2 border-ink bg-white p-5 hard-shadow-sm">
              <p className="font-heading font-bold">3. Just ask a question</p>
              <p className="mt-1 text-sm text-body-text">
                Call{" "}
                <a href={siteConfig.phoneHref} className="font-semibold text-primary underline">
                  {siteConfig.phone}
                </a>{" "}
                or use the form. No page on this site is locked behind a form.
              </p>
            </li>
          </ol>
        </div>
        <div>
          <LeadForm heading={formHeading} subheading={formSubheading} />
        </div>
      </div>
    </section>
  );
}
