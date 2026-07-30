import { ReactNode } from "react";

export default function PageHero({
  eyebrow,
  h1,
  subhead,
  children,
}: {
  eyebrow?: string;
  h1: string;
  subhead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-4xl px-4 pt-10 pb-12 md:px-8 md:pt-14">
      {eyebrow && (
        <p className="inline-block rounded-full border-2 border-ink bg-primary-tint px-4 py-1 text-xs font-heading font-bold uppercase tracking-wide">
          {eyebrow}
        </p>
      )}
      <h1 className="mt-4 text-3xl font-heading font-bold leading-tight md:text-5xl">{h1}</h1>
      {subhead && <p className="mt-4 max-w-2xl text-lg text-body-text">{subhead}</p>}
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}
