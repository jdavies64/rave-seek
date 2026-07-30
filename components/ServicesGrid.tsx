import Link from "next/link";
import { services } from "@/lib/services-data";
import Button from "./Button";

export default function ServicesGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {services.map((s) => (
        <div key={s.slug} className="rounded-2xl border-2 border-ink bg-white p-7 hard-shadow">
          <h3 className="font-heading text-2xl font-bold">{s.name}</h3>
          <p className="mt-2 text-body-text">{s.tagline}</p>
          <p className="mt-4 text-sm font-semibold text-ink">Who it&apos;s for</p>
          <p className="text-sm text-body-text">{s.whoFor}</p>
          <p className="mt-4 text-sm font-semibold text-ink">What&apos;s included</p>
          <ul className="mt-1 space-y-1 text-sm text-body-text">
            {s.whatsIncluded.slice(0, 4).map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-primary">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <Button href={`/services/${s.slug}`} variant="outline" className="mt-6">
            Learn More
          </Button>
        </div>
      ))}
    </div>
  );
}
