import Link from "next/link";
import Button from "@/components/Button";
import { siteConfig } from "@/lib/site-config";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center md:px-8">
      <p className="font-heading text-6xl font-bold text-primary md:text-7xl">404</p>
      <h1 className="mt-4 text-3xl font-heading font-bold md:text-4xl">
        This page went out on a job and didn&apos;t come back.
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-lg text-body-text">
        Either the link is wrong or we moved something. Here&apos;s where most people are headed
        anyway.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {[
          { href: "/", label: "Home", body: "Start at the top" },
          { href: "/services", label: "Services", body: "Review automation and websites" },
          { href: "/pricing", label: "Pricing", body: "$99 to $279, free 2-week trial" },
          { href: "/contact", label: "Contact", body: "Book a demo or just ask a question" },
        ].map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group rounded-2xl border-2 border-ink bg-white p-6 text-left hard-shadow-sm transition-transform hover:-translate-y-1"
          >
            <p className="font-heading font-bold">{link.label}</p>
            <p className="mt-1 text-sm text-body-text">{link.body}</p>
            <span className="mt-2 inline-block text-sm font-semibold text-primary group-hover:underline">
              Go →
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button href={siteConfig.demoLink} size="lg">
          Book a Demo
        </Button>
        <Button href={siteConfig.phoneHref} variant="secondary" size="lg">
          Call {siteConfig.phone}
        </Button>
      </div>
    </section>
  );
}
