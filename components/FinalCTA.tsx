import Button from "./Button";
import { siteConfig } from "@/lib/site-config";

export default function FinalCTA({
  headline = "Ready to stop losing jobs to the guy with more reviews?",
  subhead = "Book a 30-minute demo. No pressure, no contract to sign on the call.",
  secondaryLabel = "Email the founder directly",
  secondaryHref = `mailto:${siteConfig.founderEmail}`,
}: {
  headline?: string;
  subhead?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="border-y-2 border-ink bg-primary">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center md:px-8">
        <h2 className="text-3xl font-heading font-bold text-white md:text-4xl">{headline}</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/90">{subhead}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={siteConfig.demoLink} variant="secondary" size="lg">
            Book a Demo
          </Button>
          <Button href={secondaryHref} variant="outline" size="lg" className="!border-white !text-white hover:!bg-white/10">
            {secondaryLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
