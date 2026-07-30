export type ArticleSection = {
  id: string;
  heading: string;
  paragraphs: string[];
};

export type Article = {
  slug: string;
  title: string;
  category: "Reviews" | "Local SEO" | "Websites" | "Running a Service Business";
  author: string;
  date: string; // ISO
  excerpt: string;
  metaDescription: string;
  sections: ArticleSection[];
};

export const articles: Article[] = [
  {
    slug: "how-to-ask-for-a-google-review-without-sounding-pushy",
    title: "How to Ask for a Google Review Without Sounding Pushy",
    category: "Reviews",
    author: "Jackson Davies",
    date: "2026-06-15",
    excerpt:
      "Most owners either never ask, or ask so awkwardly the customer feels cornered. Here's the timing and wording that actually works.",
    metaDescription:
      "A practical guide to asking home service customers for a Google review without sounding pushy, including timing and wording that works.",
    sections: [
      {
        id: "why-it-feels-awkward",
        heading: "Why asking feels awkward in the first place",
        paragraphs: [
          "You just did good work. The last thing you want is to undercut it by sounding like you're begging for a favor. That's usually why owners either skip the ask entirely or bolt it onto the invoice as an afterthought nobody reads.",
          "The fix isn't a better script. It's better timing. A request that shows up at the right moment doesn't need to be clever — it just needs to show up.",
        ],
      },
      {
        id: "the-right-moment",
        heading: "The right moment is right after relief, not right after payment",
        paragraphs: [
          "Payment and satisfaction aren't the same moment. Someone can pay you and still be mid-hassle — waiting on a part, double-checking the work, dealing with a mess in the driveway. The review request should go out once the job is actually, fully done, from the customer's point of view, not just closed out in your books.",
          "For a fast job like a repair or a haul-away, that's often the same day. For a multi-week job like a re-roof or an install, it's after the final walk-through, not after the deposit.",
        ],
      },
      {
        id: "what-to-say",
        heading: "What to actually say",
        paragraphs: [
          "Keep it short and specific to the job you just did. \"Thanks for letting us take care of your AC today — if you've got 30 seconds, a review helps other folks in the area find someone they can trust\" beats a generic \"please review us\" every time, because it names the actual work.",
          "Don't ask twice in the same message. One clear ask, one link, one tap. If they don't respond, a single follow-up a few days later is fine — a barrage isn't.",
        ],
      },
      {
        id: "ask-everyone",
        heading: "Ask everyone, not just the customers you're sure about",
        paragraphs: [
          "It's tempting to only ask the customers you're confident were thrilled. That's called review gating, and it's against Google's policies and the FTC's rule on consumer reviews — not just a bad look, an actual violation.",
          "It's also bad math. If you only ask your best jobs, you're working harder for fewer total reviews. Ask everyone, and the honest average almost always looks better than the handful you'd have cherry-picked yourself.",
        ],
      },
    ],
  },
  {
    slug: "why-the-guy-with-200-reviews-outranks-you",
    title: "Why the Guy With 200 Reviews Outranks You (Even If His Work Is Worse)",
    category: "Local SEO",
    author: "Jackson Davies",
    date: "2026-07-01",
    excerpt:
      "Google's map pack rewards review volume and recency more than it rewards being the better contractor. Here's how that actually plays out.",
    metaDescription:
      "Why review volume and recency matter more than quality alone for local map pack rankings, and what home service businesses can do about it.",
    sections: [
      {
        id: "the-gap",
        heading: "The gap that doesn't make sense until you think about it",
        paragraphs: [
          "You've got a dozen reviews and a genuinely good reputation in your area. The company you keep losing bids to has 200-plus reviews and, by every account you've heard, does sloppier work. It's not fair, and it's also not a mystery once you look at what Google's map pack actually weighs.",
          "Review count and review recency are ranking signals. Not the only ones, but real ones. A business that gets reviewed constantly looks, to Google's systems, like a business that's actively serving customers right now. A business with twelve reviews from two years ago looks dormant, even if it isn't.",
        ],
      },
      {
        id: "volume-vs-quality",
        heading: "Volume isn't the enemy of quality — it's usually downstream of it",
        paragraphs: [
          "This isn't an argument for chasing five-star reviews at the expense of honesty. It's the opposite. The businesses with the most reviews usually aren't the ones with the best marketing — they're the ones who ask every single customer, every single time, instead of relying on the rare customer who leaves one unprompted.",
          "Unprompted reviews are a trickle. A handful of people out of every hundred jobs will think to leave one on their own. Everyone else needs to be asked, and most of them will, if the ask is easy.",
        ],
      },
      {
        id: "what-to-do",
        heading: "What actually moves the needle",
        paragraphs: [
          "Ask on every completed job, not just the ones you remember to follow up on. Make the ask a system, not a habit you're relying on yourself or a busy tech to keep up with.",
          "Reply to reviews, especially the constructive ones. It signals an active business, and it's a second chance to show how you handle things.",
          "Be patient. Review count compounds. A dozen reviews a month for a year is a very different position than a dozen reviews total.",
        ],
      },
    ],
  },
  {
    slug: "what-your-home-service-website-should-actually-do",
    title: "What Your Home Service Website Should Actually Do",
    category: "Websites",
    author: "Jackson Davies",
    date: "2026-07-20",
    excerpt:
      "Most contractor websites are a digital business card. Here's what a site should be doing instead: booking the job.",
    metaDescription:
      "What a home service business website should actually accomplish beyond looking nice — booking the job, not just describing the business.",
    sections: [
      {
        id: "the-business-card-problem",
        heading: "The digital business card problem",
        paragraphs: [
          "A lot of contractor websites read like a brochure: a logo, some stock photos, a paragraph about the company's values, and a contact page buried three clicks deep. It looks fine. It doesn't book jobs.",
          "The test isn't whether the site looks professional. It's whether someone standing in their driveway, phone in hand, with a leaking pipe or a dead AC, can get from your homepage to a call or a form in under ten seconds.",
        ],
      },
      {
        id: "what-actually-books-jobs",
        heading: "What actually books the job",
        paragraphs: [
          "Click-to-call on every page, not just the contact page. A short form — name, phone, what's going on — instead of a long intake form nobody finishes on their phone.",
          "Fast load time. A beautiful site that takes eight seconds to load on a job-site phone connection loses the customer before they see it.",
          "Clear service pages that match what people actually search for, instead of one vague \"services\" page trying to cover everything at once.",
        ],
      },
      {
        id: "pairing-with-reviews",
        heading: "Why this pairs with review automation",
        paragraphs: [
          "A great website with no reviews still asks a stranger to take a leap of faith. A site that shows real, recent reviews — pulled straight from your Google Business Profile — answers the trust question before it's even asked.",
          "That's the whole idea behind pairing a website with review automation: the site earns the click, and a steady stream of honest reviews earns the trust that turns the click into a booked job.",
        ],
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export const blogCategories: Article["category"][] = [
  "Reviews",
  "Local SEO",
  "Websites",
  "Running a Service Business",
];
