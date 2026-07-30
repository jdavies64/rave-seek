export type PricingTier = {
  slug: string;
  name: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  whoFor: string;
  features: string[];
  featured?: boolean;
};

export const pricingTiers: PricingTier[] = [
  {
    slug: "starter",
    name: "Starter",
    monthlyPrice: 99,
    annualMonthlyPrice: 84,
    whoFor: "One location, just getting review requests off a sticky note and onto autopilot.",
    features: [
      "Automated text & email review requests",
      "Standard follow-up sequence",
      "AI-drafted review replies",
      "Monthly performance report",
      "1 business location",
      "Email support",
    ],
  },
  {
    slug: "growth",
    name: "Growth",
    monthlyPrice: 179,
    annualMonthlyPrice: 150,
    whoFor: "Busier shops that want past customers re-asked and everything connected to the tools they already run.",
    features: [
      "Everything in Starter",
      "Review reactivation for past completed jobs",
      "Dynamic multi-step follow-up sequences",
      "Zapier & CRM integration",
      "Unlimited team members",
      "Priority support",
    ],
    featured: true,
  },
  {
    slug: "pro",
    name: "Pro",
    monthlyPrice: 279,
    annualMonthlyPrice: 233,
    whoFor: "Owners who want it fully dialed in for their trade, with a real person setting it up.",
    features: [
      "Everything in Growth",
      "1-on-1 setup call with our team",
      "Custom follow-up sequences by job type",
      "Dedicated onboarding",
      "Discount when paired with a RaveSeek website",
    ],
  },
];

export const pricingNotes = {
  trial: "Every plan starts with a free 2-week trial. See real requests go out before you pay for anything.",
  contract: "No long-term contract. Cancel any time from the dashboard.",
  setupFee: "No setup fee. Most accounts are live within one afternoon.",
  notIncluded:
    "Not included in any plan: paid ad spend, review removal or filtering of any kind (we don't offer that, and neither should anyone), and custom website builds — those are priced separately under Websites.",
};
