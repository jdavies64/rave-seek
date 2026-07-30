import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import Button from "@/components/Button";
import FinalCTA from "@/components/FinalCTA";
import JsonLd from "@/components/JsonLd";
import { articles, getArticle } from "@/lib/blog-data";
import { articleSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical: `${siteConfig.url}/resources/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.metaDescription,
      publishedTime: article.date,
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 2);
  const midpoint = Math.ceil(article.sections.length / 2);

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: article.title,
          description: article.metaDescription,
          author: article.author,
          datePublished: article.date,
          url: `${siteConfig.url}/resources/${article.slug}`,
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Resources", href: "/resources" },
          { name: article.title, href: `/resources/${article.slug}` },
        ]}
      />

      <article className="mx-auto max-w-3xl px-4 pt-8 pb-16 md:px-8">
        <span className="inline-block rounded-full border-2 border-ink bg-primary-tint px-3 py-1 text-xs font-heading font-bold">
          {article.category}
        </span>
        <h1 className="mt-4 text-3xl font-heading font-bold leading-tight md:text-4xl">
          {article.title}
        </h1>
        <p className="mt-4 text-sm text-muted">
          By {article.author} · {formatDate(article.date)}
        </p>

        {/* Table of contents */}
        <nav
          aria-label="Table of contents"
          className="mt-8 rounded-2xl border-2 border-ink bg-white p-6 hard-shadow-sm"
        >
          <p className="font-heading font-bold">What&apos;s in here</p>
          <ol className="mt-3 space-y-2 text-sm">
            {article.sections.map((section, i) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-primary hover:underline">
                  {i + 1}. {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Body */}
        <div className="mt-10 space-y-10">
          {article.sections.map((section, i) => (
            <div key={section.id}>
              <section id={section.id} className="scroll-mt-24">
                <h2 className="text-2xl font-heading font-bold md:text-3xl">{section.heading}</h2>
                <div className="mt-4 space-y-4 text-lg text-body-text">
                  {section.paragraphs.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </section>

              {/* Mid-article CTA */}
              {i === midpoint - 1 && (
                <div className="mt-10 rounded-2xl border-2 border-ink bg-primary-tint p-6 hard-shadow">
                  <p className="font-heading text-lg font-bold">
                    Want this handled instead of managed?
                  </p>
                  <p className="mt-2 text-sm text-body-text">
                    RaveSeek asks every completed customer for you, automatically. Free 2-week
                    trial, live in an afternoon, no long-term contract.
                  </p>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <Button href={siteConfig.demoLink}>Book a Demo</Button>
                    <Button href="/pricing" variant="secondary">
                      See Pricing
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Author footer */}
        <div className="mt-12 rounded-2xl border-2 border-ink bg-white p-6 hard-shadow-sm">
          <p className="font-heading font-bold">{article.author}</p>
          <p className="mt-2 text-sm text-body-text">
            Cost analyst by day, founder of RaveSeek the rest of the time. Writes about the gap
            between doing good work and getting credit for it.{" "}
            <a
              href={`mailto:${siteConfig.founderEmail}`}
              className="font-semibold text-primary underline"
            >
              {siteConfig.founderEmail}
            </a>
          </p>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="font-heading text-xl font-bold">Read next</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/resources/${r.slug}`}
                  className="group rounded-2xl border-2 border-ink bg-white p-5 hard-shadow-sm transition-transform hover:-translate-y-1"
                >
                  <p className="text-xs font-heading font-bold text-primary">{r.category}</p>
                  <p className="mt-2 font-heading font-bold leading-snug">{r.title}</p>
                  <span className="mt-2 inline-block text-sm font-semibold text-primary group-hover:underline">
                    Read it →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        <Link
          href="/resources"
          className="mt-10 inline-block text-sm font-semibold text-primary hover:underline"
        >
          ← All resources
        </Link>
      </article>

      <FinalCTA
        headline="Stop losing reviews you already earned."
        subhead="Book a demo and we'll look at your Google profile together."
        secondaryLabel="Read more resources"
        secondaryHref="/resources"
      />
    </>
  );
}
