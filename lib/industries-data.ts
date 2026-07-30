export type Industry = {
  slug: string;
  name: string; // e.g. "HVAC"
  pluralLabel: string; // e.g. "HVAC Businesses"
  h1: string;
  metaDescription: string;
  leadParagraph: string;
  breakdownPoints: string[];
  triggerLogic: { title: string; body: string };
  seasonality: string[];
  siblings: string[]; // slugs
  faq: { q: string; a: string }[];
};

export const industries: Industry[] = [
  {
    slug: "hvac",
    name: "HVAC",
    pluralLabel: "HVAC Businesses",
    h1: "Review Automation for HVAC Businesses",
    metaDescription:
      "Automated review requests for HVAC companies, timed to fire after the system is confirmed running and paid for, not after the diagnostic.",
    leadParagraph:
      "A no-cool call at 6pm in July isn't a moment your customer wants to talk about. It's a moment they want to be over. HVAC reviews don't break down because the work is bad. They break down because the ask, if it happens at all, lands at the wrong point in the job.",
    breakdownPoints: [
      "Diagnostic fee gets invoiced same-day, and that's the last contact the customer has, and the actual repair or install happens on a separate visit that nobody follows up on.",
      "Tune-up visits feel too routine to ask about, so techs skip it, even though a spring AC check or fall furnace check is exactly when a customer is happiest.",
      "Emergency after-hours repairs end in relief, not delight, so asking in that moment, before the system has run for a day, gets a rushed or lukewarm response.",
    ],
    triggerLogic: {
      title: "When the request should fire, and why",
      body: "The request goes out after the system is confirmed running and the invoice is paid, not right after the diagnostic, and not mid-repair. For maintenance agreement visits, it fires when that specific visit is marked complete, not bundled into the annual renewal email where it gets ignored.",
    },
    seasonality: [
      "Spring AC tune-up season",
      "Summer no-cool emergency spikes",
      "Fall furnace check season",
      "Winter no-heat emergency spikes",
    ],
    siblings: ["roofing", "repairs"],
    faq: [
      {
        q: "Does a tune-up visit really justify a review request?",
        a: "Yes, and it's usually your best-timed one. The customer didn't have an emergency, the system works, and the visit is fresh. That's the moment, not six months later.",
      },
      {
        q: "What about emergency after-hours calls?",
        a: "We hold the request until the system has been running for a day and the invoice is settled. Asking the night of an emergency call gets a rushed answer, not a real one.",
      },
    ],
  },
  {
    slug: "lawn-care",
    name: "Lawn Care",
    pluralLabel: "Lawn Care & Landscaping Businesses",
    h1: "Review Automation for Lawn Care Businesses",
    metaDescription:
      "Automated review requests for lawn care and landscaping companies, timed around season milestones instead of every single mow.",
    leadParagraph:
      "A weekly mowing route is the hardest review flow in home services to get right. Ask after every visit and customers tune it out by week three. Never ask, and a spring cleanup or fall leaf haul that actually impressed someone goes unrecorded.",
    breakdownPoints: [
      "Recurring route customers get lumped into one ongoing relationship, so nobody asks after visit #40 because it feels repetitive to the crew.",
      "One-time jobs like a spring cleanup or a fall leaf removal get a great result, but the crew is already loading the trailer for the next stop before anyone thinks to ask.",
      "Aeration and overseed jobs are seasonal and easy to forget about entirely, even though they're often the highest-ticket, highest-satisfaction visit of the year.",
    ],
    triggerLogic: {
      title: "When the request should fire, and why",
      body: "For recurring route customers, the request fires on a season-milestone cadence (after the first cut of spring, after the fall cleanup) instead of after every single mow. Asking weekly trains customers to ignore it. For one-time jobs like a cleanup or an aeration visit, it fires the same day, once the invoice is paid.",
    },
    seasonality: [
      "Spring green-up and first cuts",
      "Summer mowing route",
      "Fall cleanup and leaf removal",
      "Aeration and overseed windows",
    ],
    siblings: ["roofing", "junk-removal"],
    faq: [
      {
        q: "Won't asking every week annoy recurring customers?",
        a: "That's exactly why we don't. Route customers get asked at season milestones, not every mow. It reads as a real check-in instead of a nag.",
      },
      {
        q: "What about one-time jobs like a spring cleanup?",
        a: "Those fire the same day, right after the invoice is paid. That's when the yard looks best and the relief is freshest.",
      },
    ],
  },
  {
    slug: "roofing",
    name: "Roofing",
    pluralLabel: "Roofing Businesses",
    h1: "Review Automation for Roofing Businesses",
    metaDescription:
      "Automated review requests for roofing companies, timed to fire after final walk-through and payment, not at the start of a multi-week insurance claim.",
    leadParagraph:
      "A full re-roof or an insurance claim job can run weeks or months from first inspection to final payment. By the time it's done, most homeowners have moved on emotionally, which is exactly why the timing of the ask matters more in roofing than almost any other trade.",
    breakdownPoints: [
      "Insurance claim jobs stretch across weeks of adjuster calls and material delays, so asking early gets buried, and asking too late gets ignored.",
      "Small leak repairs feel too minor to bring up, even though a fast, no-drama leak fix is a strong review moment.",
      "Big re-roof jobs end with a walk-through the homeowner doesn't always fully understand, so satisfaction at job-complete is murkier than it looks.",
    ],
    triggerLogic: {
      title: "When the request should fire, and why",
      body: "The request fires after the final walk-through is signed off and, for insurance claim jobs, after the final payment clears, not at the start of a multi-week claims process. Small leak repairs get asked the same day, while the relief is still fresh.",
    },
    seasonality: [
      "Spring and summer storm season (hail, wind damage)",
      "Pre-winter inspection and repair season",
    ],
    siblings: ["hvac", "repairs"],
    faq: [
      {
        q: "How do you handle review timing on long insurance claim jobs?",
        a: "We wait for the signal that actually means done: final walk-through signed off and final payment received, not the day the claim was approved.",
      },
      {
        q: "Do you ask about small repairs, or just big re-roofs?",
        a: "Both. A fast leak fix is often a better review moment than a six-week re-roof, because the relief is immediate and the memory is clean.",
      },
    ],
  },
  {
    slug: "repairs",
    name: "Repairs",
    pluralLabel: "Home Repair & Handyman Businesses",
    h1: "Review Automation for Home Repair Businesses",
    metaDescription:
      "Automated review requests for handyman and home repair businesses, timed to fire after every item on the punch list is closed out.",
    leadParagraph:
      "Repair work lives or dies on punch lists. A six-item job that's five items done isn't done, but it's easy for a review request to fire off the invoice before the last item is actually closed out.",
    breakdownPoints: [
      "Single-item jobs like a drywall patch or a door fix feel too minor for a tech to bring up asking for a review.",
      "Punch-list jobs get marked complete internally when item five of six is done, and the homeowner's attention has already moved on by the time item six wraps.",
      "Warranty callback visits get treated as an afterthought instead of a second chance to ask, even when the callback goes well.",
    ],
    triggerLogic: {
      title: "When the request should fire, and why",
      body: "For punch-list jobs, the request fires only after every item is checked off and the invoice is closed, not after the first or second item. Single-visit repairs get asked the same day. A successful warranty callback re-opens the request, since it's often the moment that actually earns the review.",
    },
    seasonality: [
      "Post-storm bump (wind and water damage repairs)",
      "Spring home-sale season, when punch lists spike before listing",
    ],
    siblings: ["roofing", "junk-removal"],
    faq: [
      {
        q: "What if a job has a warranty callback?",
        a: "A clean callback is often the moment that earns the review, not the original visit. We time the request to that instead of the first appointment.",
      },
      {
        q: "Do small jobs get skipped?",
        a: "No. Every completed job gets asked, small or large. A quick, well-done drywall patch is still a real job.",
      },
    ],
  },
  {
    slug: "junk-removal",
    name: "Junk Removal",
    pluralLabel: "Junk Removal Businesses",
    h1: "Review Automation for Junk Removal Businesses",
    metaDescription:
      "Automated review requests for junk removal businesses, timed to fire the moment the truck leaves and the invoice is paid.",
    leadParagraph:
      "Junk removal is one of the fastest jobs in home services. The crew loads the truck and is gone in twenty minutes. That speed is a selling point, and it's also why the review request has to fire immediately, before the relief of an empty garage fades.",
    breakdownPoints: [
      "It's a fast, transactional job, and nobody stands around long enough after the truck pulls away to be asked in person.",
      "Recurring commercial pickup accounts never get asked because the point of contact is a property manager or office admin, not the person who actually saw the job.",
      "Same-day and on-demand jobs move so fast that the review request, if it's manual, just never happens.",
    ],
    triggerLogic: {
      title: "When the request should fire, and why",
      body: "For one-time jobs, the request fires immediately after the truck leaves and the invoice is paid. Momentum matters most here, because the relief fades fast once the garage is empty. For recurring commercial accounts, it fires on a set cadence rather than after every single pickup.",
    },
    seasonality: [
      "Spring cleanout season",
      "Summer moving season",
      "Post-holiday declutter (January)",
      "Estate cleanouts, steady year-round",
    ],
    siblings: ["lawn-care", "repairs"],
    faq: [
      {
        q: "Isn't the job too fast for a review request to make sense?",
        a: "That speed is exactly why timing matters. We send the request the moment the invoice is paid, while the empty garage is still satisfying, not two days later.",
      },
      {
        q: "How do you handle commercial accounts?",
        a: "Recurring commercial pickups get asked on a set cadence tied to the account, not after every single stop, since the person paying isn't always the person who saw the crew.",
      },
    ],
  },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}
