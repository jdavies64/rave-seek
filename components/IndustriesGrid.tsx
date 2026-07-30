import Link from "next/link";
import { industries } from "@/lib/industries-data";

export default function IndustriesGrid({ exclude }: { exclude?: string }) {
  const items = exclude ? industries.filter((i) => i.slug !== exclude) : industries;

  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
      {items.map((ind) => (
        <Link
          key={ind.slug}
          href={`/industries/${ind.slug}`}
          className="group rounded-2xl border-2 border-ink bg-white p-5 hard-shadow-sm transition-transform hover:-translate-y-1 hover:hard-shadow"
        >
          <p className="font-heading font-bold">{ind.name}</p>
          <p className="mt-1 text-sm text-body-text">
            Review automation built for {ind.name.toLowerCase()} job flows.
          </p>
          <span className="mt-3 inline-block text-sm font-semibold text-primary group-hover:underline">
            See how it works →
          </span>
        </Link>
      ))}
    </div>
  );
}
