export const siteConfig = {
  name: "RaveSeek",
  displayName: "Rave Seek",
  domain: "raveseek.com",
  url: "https://www.raveseek.com",
  tagline: "Never miss another review.",
  description:
    "RaveSeek helps home service businesses collect more honest reviews, automatically, and ship websites built to book jobs instead of just describing them.",
  phone: "623-236-4745",
  phoneHref: "tel:+16232364745",
  email: "hello@raveseek.com",
  founderEmail: "jackson@raveseek.com",
  founderName: "Jackson Davies",
  // Swap for the real GHL calendar link when it exists — see SETUP_TODO.md
  demoLink: "https://calendly.com/jacksondavies64/30min",
  // No self-serve flow yet — CTA points at the demo link instead of a fake onboarding page.
  onboardingLink: null as string | null,
  // No client dashboard yet — nav "Log In" item is omitted entirely, not linked to nothing.
  dashboardLink: null as string | null,
  // Swap for the real GHL webhook when it exists — see SETUP_TODO.md
  leadFormEndpoint: "mailto:hello@raveseek.com",
  social: {
    facebook: "https://www.facebook.com/raveseek",
    instagram: "https://www.instagram.com/raveseek",
  },
} as const;

export const conversionCopy = {
  primary: "Book a Demo",
  secondaryWatch: "Watch the 2-Minute Walkthrough",
  lowCommitment: "Ask a Quick Question",
  callToAction: "Start Getting Reviews",
};
