import { ReactNode } from "react";
import Breadcrumbs from "./Breadcrumbs";
import FinalCTA from "./FinalCTA";

export default function LegalPage({
  title,
  href,
  lastUpdated,
  children,
}: {
  title: string;
  href: string;
  lastUpdated: string;
  children: ReactNode;
}) {
  return (
    <>
      <Breadcrumbs items={[{ name: title, href }]} />
      <article className="mx-auto max-w-3xl px-4 pt-8 pb-16 md:px-8">
        <h1 className="text-3xl font-heading font-bold md:text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-muted">Last updated: {lastUpdated}</p>
        <div className="legal mt-10 space-y-6 text-body-text">{children}</div>
      </article>
      <FinalCTA
        headline="Questions about any of this?"
        subhead="Ask a real person instead of guessing at legal text."
        secondaryLabel="Email us"
        secondaryHref="mailto:hello@raveseek.com"
      />
    </>
  );
}
