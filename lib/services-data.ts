export type Service = {
  slug: string;
  name: string;
  shortName: string;
  h1: string;
  tagline: string;
  whoFor: string;
  whatsIncluded: string[];
  metaDescription: string;
};

export const services: Service[] = [
  {
    slug: "review-automation",
    name: "Review Automation",
    shortName: "Review Automation",
    h1: "Review Automation for Home Service Businesses",
    tagline:
      "Every completed job gets a request. Automatically, on a schedule, with no one on your team remembering to do it.",
    whoFor:
      "Owners who finish good work every week and have almost nothing on Google to show for it.",
    whatsIncluded: [
      "Automated text and email review requests",
      "Timing logic tuned to your trade",
      "Follow-up sequences for customers who don't respond the first time",
      "AI-drafted replies to every review, good or bad",
      "A simple report of what went out and what came back",
    ],
    metaDescription:
      "Automated review collection for home service businesses. Every completed job gets asked, on a schedule, with follow-ups and reply drafting built in.",
  },
  {
    slug: "websites",
    name: "Websites",
    shortName: "Websites",
    h1: "Websites for Home Service Businesses",
    tagline:
      "A site that books the job instead of just describing your business.",
    whoFor:
      "Owners whose current site is a digital business card — nice to look at, doesn't ring the phone.",
    whatsIncluded: [
      "Pages built around the services you actually sell",
      "Fast load times on a phone with one bar of signal",
      "Click-to-call and short forms on every page",
      "Conversion tracking so you know what's working",
      "Google Business Profile alignment",
    ],
    metaDescription:
      "Websites for home service businesses, built to book jobs. Fast, mobile-first, and aligned with your Google Business Profile.",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
