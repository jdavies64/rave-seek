"use client";

import { useState } from "react";
import Button from "./Button";
import { pricingTiers, pricingNotes } from "@/lib/pricing-data";
import { siteConfig } from "@/lib/site-config";

export default function PricingTiers() {
  const [annual, setAnnual] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-center gap-3">
        <span className={`text-sm font-semibold ${!annual ? "text-ink" : "text-muted"}`}>
          Monthly
        </span>
        <button
          role="switch"
          aria-checked={annual}
          onClick={() => setAnnual((v) => !v)}
          className="tap-target relative h-8 w-14 rounded-full border-2 border-ink bg-white"
        >
          <span
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-primary transition-all ${
              annual ? "left-7" : "left-1"
            }`}
          />
        </button>
        <span className={`text-sm font-semibold ${annual ? "text-ink" : "text-muted"}`}>
          Annual <span className="text-primary">(save ~15%)</span>
        </span>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {pricingTiers.map((tier) => (
          <div
            key={tier.slug}
            className={`flex flex-col rounded-2xl border-2 border-ink bg-white p-7 ${
              tier.featured ? "hard-shadow-primary ring-2 ring-primary" : "hard-shadow"
            }`}
          >
            {tier.featured && (
              <span className="mb-3 inline-block w-fit rounded-full bg-primary px-3 py-1 text-xs font-heading font-bold text-white">
                Most Popular
              </span>
            )}
            <h3 className="font-heading text-2xl font-bold">{tier.name}</h3>
            <p className="mt-3">
              <span className="font-heading text-4xl font-bold">
                ${annual ? tier.annualMonthlyPrice : tier.monthlyPrice}
              </span>
              <span className="text-body-text">/mo</span>
            </p>
            {annual && (
              <p className="text-xs text-muted">Billed annually</p>
            )}
            <p className="mt-3 text-sm text-body-text">{tier.whoFor}</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm">
              {tier.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="text-primary">✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Button
              href={siteConfig.demoLink}
              variant={tier.featured ? "primary" : "outline"}
              className="mt-6"
            >
              Start Free Trial
            </Button>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-body-text">
        <p>✓ {pricingNotes.trial}</p>
        <p>✓ {pricingNotes.contract}</p>
        <p>✓ {pricingNotes.setupFee}</p>
      </div>
    </div>
  );
}
