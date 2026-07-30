export type FAQItem = {
  id: string;
  category:
    | "Getting Started"
    | "Review Automation"
    | "Websites"
    | "Pricing & Billing"
    | "Compliance & Google's Rules"
    | "Integrations";
  q: string;
  a: string;
  homeFeatured?: boolean;
};

export const faqs: FAQItem[] = [
  {
    id: "getting-started-1",
    category: "Getting Started",
    q: "How long does setup actually take?",
    a: "Most accounts are live the same afternoon you connect your Google Business Profile. There's no long onboarding queue.",
    homeFeatured: true,
  },
  {
    id: "getting-started-2",
    category: "Getting Started",
    q: "Do I need to be technical to run this?",
    a: "No. Once it's set up, RaveSeek runs in the background. You mark a job complete the way you already do, and the request goes out on its own.",
  },
  {
    id: "getting-started-3",
    category: "Getting Started",
    q: "What do you need from me to get started?",
    a: "Access to your Google Business Profile and a way to tell us when a job is complete — that can be as simple as a text, or a connection to the CRM you already use.",
  },
  {
    id: "review-automation-1",
    category: "Review Automation",
    q: "How is this different from just texting customers myself?",
    a: "It's the same ask, just on autopilot. No job falls through the cracks because someone forgot to send the text at 6pm on a Friday.",
    homeFeatured: true,
  },
  {
    id: "review-automation-2",
    category: "Review Automation",
    q: "Can I control what the message says?",
    a: "Yes. The message is written for your trade and your voice, and you approve it before anything goes out to a single customer.",
  },
  {
    id: "review-automation-3",
    category: "Review Automation",
    q: "Do you write the review for the customer?",
    a: "No. We ask for an honest review and, where useful, draft your reply to what they write. We never write or suggest the customer's review for them.",
  },
  {
    id: "websites-1",
    category: "Websites",
    q: "Do I have to switch domains?",
    a: "No. We can build on your existing domain or set up a new one — either way, we handle the DNS work.",
  },
  {
    id: "websites-2",
    category: "Websites",
    q: "How long does a website take?",
    a: "Most sites are live in two to four weeks, depending on how fast we get your content and photos back from you.",
  },
  {
    id: "pricing-1",
    category: "Pricing & Billing",
    q: "How does billing work?",
    a: "You're billed monthly or annually, whichever you pick at signup. The 2-week trial happens before your first charge.",
    homeFeatured: true,
  },
  {
    id: "pricing-2",
    category: "Pricing & Billing",
    q: "Can I cancel any time?",
    a: "Yes. There's no long-term contract. Cancel from your dashboard whenever you want and you won't be billed again.",
    homeFeatured: true,
  },
  {
    id: "pricing-3",
    category: "Pricing & Billing",
    q: "What happens to my data if I cancel?",
    a: "You keep your Google Business Profile, your reviews, and your customer list — that's yours. We delete your data from our systems on request. See our Privacy Policy for the full process.",
  },
  {
    id: "pricing-4",
    category: "Pricing & Billing",
    q: "Do I own my Google Business Profile?",
    a: "Yes, always. We connect to it to send requests and draft replies. We never take ownership of it, and you can disconnect us at any time.",
    homeFeatured: true,
  },
  {
    id: "compliance-1",
    category: "Compliance & Google's Rules",
    q: "Will this get me more 5-star reviews?",
    a: "We don't promise that, and you should be skeptical of anyone who does. What we do is make sure every completed job gets asked, honestly, on a schedule. When every customer is asked instead of just the happy ones you remember to text, the average tends to go up on its own — but that's a byproduct of asking everyone, not a guarantee we're selling.",
    homeFeatured: true,
  },
  {
    id: "compliance-2",
    category: "Compliance & Google's Rules",
    q: "Do you filter out unhappy customers before they leave a review?",
    a: "No. That practice is called review gating, and it violates both Google's policies and the FTC's rule on consumer reviews. Every completed customer gets the same request, routed to the same public review page. No exceptions.",
    homeFeatured: true,
  },
  {
    id: "compliance-3",
    category: "Compliance & Google's Rules",
    q: "Can you get rid of a bad review?",
    a: "No, and we wouldn't build that even if we could. If a review violates Google's own content policies, you can flag it directly with Google — that's the only legitimate path, and it's yours to take, not ours.",
  },
  {
    id: "compliance-4",
    category: "Compliance & Google's Rules",
    q: "Is texting customers even allowed?",
    a: "Yes, when it's done right. Every form on this site that collects a phone number has an explicit, unchecked-by-default consent checkbox naming RaveSeek, the purpose of the message, and how to opt out. See our SMS Terms & Conditions for the full policy.",
  },
  {
    id: "integrations-1",
    category: "Integrations",
    q: "What does this connect to?",
    a: "Your Google Business Profile is required. Beyond that, most accounts connect through Zapier or a direct CRM integration, so job-complete triggers can come from whatever system you already run your business on.",
  },
  {
    id: "integrations-2",
    category: "Integrations",
    q: "I don't use a CRM. Can this still work?",
    a: "Yes. A lot of our customers mark a job complete with a text or a simple form — you don't need existing software to get started.",
  },
];

export function faqsByCategory() {
  const categories: FAQItem["category"][] = [
    "Getting Started",
    "Review Automation",
    "Websites",
    "Pricing & Billing",
    "Compliance & Google's Rules",
    "Integrations",
  ];
  return categories.map((category) => ({
    category,
    items: faqs.filter((f) => f.category === category),
  }));
}

export function homeFeaturedFaqs() {
  return faqs.filter((f) => f.homeFeatured);
}
