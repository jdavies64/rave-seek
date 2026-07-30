import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export default function Breadcrumbs({
  items,
}: {
  items: { name: string; href: string }[];
}) {
  const full = [{ name: "Home", href: "/" }, ...items];
  const schema = breadcrumbSchema(
    full.map((i) => ({ name: i.name, url: `${siteConfig.url}${i.href}` }))
  );

  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 pt-6 md:px-8">
      <JsonLd data={schema} />
      <ol className="flex flex-wrap items-center gap-1 text-xs text-muted">
        {full.map((item, i) => (
          <li key={item.href} className="flex items-center gap-1">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === full.length - 1 ? (
              <span className="text-ink font-medium">{item.name}</span>
            ) : (
              <Link href={item.href} className="hover:text-primary">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
