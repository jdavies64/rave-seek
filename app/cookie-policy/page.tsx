import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "What cookies RaveSeek uses, what each category does, and how to control or disable them in your browser.",
  alternates: { canonical: `${siteConfig.url}/cookie-policy` },
};

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie Policy" href="/cookie-policy" lastUpdated="July 30, 2026">
      <p>
        This page explains the cookies and similar technologies used on raveseek.com and how to
        control them.
      </p>

      <h2>What cookies are</h2>
      <p>
        Cookies are small text files a website stores on your device. They let a site remember
        things between page loads, and they let site owners understand how the site is being used.
      </p>

      <h2>Categories we use</h2>

      <h3>Strictly necessary</h3>
      <p>
        Required for the site and the client dashboard to function: things like session state,
        security, load balancing, and remembering that you dismissed a notice. These can&apos;t be
        turned off through us, since the site won&apos;t work correctly without them.
      </p>

      <h3>Analytics</h3>
      <p>
        Help us understand which pages get visited, how people arrive, and where they leave. We use
        this in aggregate to improve the site. It tells us that a pricing page got 400 visits, not
        who you are.
      </p>

      <h3>Functional</h3>
      <p>
        Remember preferences like whether you were looking at monthly or annual pricing, so the site
        behaves sensibly as you move around.
      </p>

      <h3>Marketing and attribution</h3>
      <p>
        If you arrive from an ad or a referral link, these help us understand which channel brought
        you, so we know what&apos;s worth continuing. We do not use cookies to build advertising
        profiles about you or sell data to advertisers.
      </p>

      <h2>Third parties that may set cookies</h2>
      <ul>
        <li>
          <strong>Our analytics provider</strong>, for the aggregate site usage described above.
        </li>
        <li>
          <strong>Our scheduling provider</strong>, when the demo booking calendar is embedded on
          the Contact page.
        </li>
        <li>
          <strong>Our hosting provider</strong>, for security and performance.
        </li>
      </ul>
      <p>
        Each of these has its own privacy and cookie policy governing what it collects through its
        own technology.
      </p>

      <h2>How to control cookies</h2>
      <p>
        Every major browser lets you view, delete, and block cookies. Look under Settings for
        &ldquo;Privacy,&rdquo; &ldquo;Cookies,&rdquo; or &ldquo;Site data.&rdquo; You can also use
        private or incognito browsing, which discards cookies when you close the window.
      </p>
      <p>
        Blocking all cookies will break parts of this site, including the embedded booking
        calendar. Blocking analytics and marketing cookies specifically won&apos;t affect anything
        you can see.
      </p>

      <h2>Do Not Track</h2>
      <p>
        Browsers send Do Not Track signals inconsistently and there&apos;s no agreed standard for
        honoring them, so we don&apos;t claim to respond to the signal. Use your browser&apos;s
        cookie controls instead, which actually work.
      </p>

      <h2>More information</h2>
      <p>
        For the full picture of what we collect and why, see our{" "}
        <Link href="/privacy">Privacy Policy</Link>. Questions:{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </LegalPage>
  );
}
