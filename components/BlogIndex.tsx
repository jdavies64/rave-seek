"use client";

import { useState } from "react";
import Link from "next/link";
import { articles, blogCategories, type Article } from "@/lib/blog-data";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogIndex() {
  const [active, setActive] = useState<Article["category"] | "All">("All");
  const visible = active === "All" ? articles : articles.filter((a) => a.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {(["All", ...blogCategories] as const).map((cat) => {
          const isActive = active === cat;
          const count =
            cat === "All" ? articles.length : articles.filter((a) => a.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`tap-target rounded-full border-2 border-ink px-4 py-2 text-sm font-heading font-bold transition-colors ${
                isActive ? "bg-primary text-white" : "bg-white text-ink hover:bg-primary-tint"
              }`}
            >
              {cat} <span className="opacity-60">({count})</span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((article) => (
          <Link
            key={article.slug}
            href={`/resources/${article.slug}`}
            className="group flex flex-col rounded-2xl border-2 border-ink bg-white p-6 hard-shadow transition-transform hover:-translate-y-1"
          >
            <span className="inline-block w-fit rounded-full border-2 border-ink bg-primary-tint px-3 py-1 text-xs font-heading font-bold">
              {article.category}
            </span>
            <h2 className="mt-4 font-heading text-lg font-bold leading-snug">{article.title}</h2>
            <p className="mt-2 flex-1 text-sm text-body-text">{article.excerpt}</p>
            <p className="mt-4 text-xs text-muted">
              {article.author} · {formatDate(article.date)}
            </p>
            <span className="mt-2 text-sm font-semibold text-primary group-hover:underline">
              Read it →
            </span>
          </Link>
        ))}
      </div>

      {visible.length === 0 && (
        <div className="mt-10 rounded-2xl border-2 border-dashed border-ink/40 bg-white/60 p-10 text-center">
          <p className="font-heading font-bold text-ink">Nothing here yet</p>
          <p className="mt-2 text-sm text-body-text">
            We haven&apos;t written anything in this category yet. More on the way.
          </p>
        </div>
      )}
    </div>
  );
}
