import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How RaveSeek collects, uses, and protects information, including how we handle our clients' customer data and how to request deletion.",
  alternates: { canonical: `${siteConfig.url}/privacy` },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" href="/privacy" lastUpdated="July 30, 2026">
      <p>
        This policy explains what RaveSeek collects, why, how long we keep it, and how to get it
        deleted. It covers two different groups of people, and the distinction matters: our{" "}
        <strong>clients</strong> (home service businesses who hire us) and our clients&apos;{" "}
        <strong>customers</strong> (the homeowners who receive review requests).
      </p>

      <h2>Who we are</h2>
      <p>
        RaveSeek provides review automation and website services to home service businesses in the
        United States. You can reach us at{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or{" "}
        <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>.
      </p>

      <h2>Information we collect from clients and prospects</h2>
      <ul>
        <li>
          <strong>Contact and business information</strong> you submit through forms on this site:
          name, business name, industry, phone number, email address, and whatever you tell us
          about your situation.
        </li>
        <li>
          <strong>Account information</strong> if you become a client: billing details (processed
          by our payment processor, not stored by us), plan selection, and login credentials.
        </li>
        <li>
          <strong>Connected account access</strong>: with your authorization, read and write access
          to your Google Business Profile so we can send review requests and draft replies.
        </li>
        <li>
          <strong>Usage and device data</strong> when you browse this site: pages viewed, referring
          source, browser and device type, and approximate region derived from IP address.
        </li>
      </ul>

      <h2>Information we process on behalf of our clients</h2>
      <p>
        To send review requests, our clients provide us with limited information about customers
        whose jobs are complete: typically a name, a phone number and/or email address, and the
        job completion date and job type.
      </p>
      <p>
        <strong>This data belongs to our client, not to us.</strong> We act as a processor on their
        behalf. We use it only to send the review requests and follow-ups our client has
        configured, and to report back to that client on results. Specifically, we do not:
      </p>
      <ul>
        <li>Sell it, rent it, or share it with data brokers</li>
        <li>Use it to market our own services to our clients&apos; customers</li>
        <li>Combine it across clients or use it to build any cross-client profile or audience</li>
        <li>Use it to train any general-purpose machine learning model</li>
      </ul>
      <p>
        If you received a text or email from a home service business powered by RaveSeek and you
        want your information removed, you can reply STOP to any text to stop messages
        immediately, or email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> and
        we&apos;ll remove you and notify the business.
      </p>

      <h2>How we use information</h2>
      <ul>
        <li>To provide the services our clients hired us for</li>
        <li>To respond to inquiries submitted through this site</li>
        <li>To send review requests and follow-ups on behalf of our clients</li>
        <li>To draft review replies for our clients&apos; approval</li>
        <li>To bill clients and prevent fraud</li>
        <li>To improve the reliability and performance of our own service</li>
        <li>To meet legal and carrier compliance obligations</li>
      </ul>

      <h2>Text messaging and consent</h2>
      <p>
        Every form on this site that collects a phone number includes an explicit consent
        checkbox, unchecked by default, naming RaveSeek, the purpose of the messages, that message
        and data rates may apply, and that replying STOP opts you out. We do not add anyone to a
        messaging program without that affirmative consent.
      </p>
      <p>
        Consent to receive text messages is never a condition of purchasing anything. Mobile
        opt-in data and consent records are not shared with third parties or affiliates for
        marketing purposes. Full detail is on our{" "}
        <Link href="/sms-terms">SMS Terms &amp; Conditions</Link> page.
      </p>

      <h2>Who we share information with</h2>
      <p>
        We share information only with service providers who need it to operate our service, each
        of which is contractually limited to that purpose:
      </p>
      <ul>
        <li>
          <strong>Messaging and communications platforms</strong> that transmit texts and emails on
          our clients&apos; behalf
        </li>
        <li>
          <strong>Payment processors</strong> that handle client billing
        </li>
        <li>
          <strong>Hosting and infrastructure providers</strong> that run this site and our
          application
        </li>
        <li>
          <strong>Analytics providers</strong> that help us understand site usage in aggregate
        </li>
        <li>
          <strong>Google</strong>, when sending review requests to or reading review data from a
          client&apos;s Google Business Profile under that client&apos;s authorization
        </li>
      </ul>
      <p>
        We may also disclose information if required by law, or in connection with a merger or
        acquisition, in which case we&apos;ll notify affected clients.
      </p>

      <h2>Data ownership</h2>
      <p>
        Our clients own their customer lists, their reviews, and their Google Business Profile. We
        never claim ownership of any of it. Connecting your Google Business Profile to RaveSeek
        does not transfer control of it, and you can revoke our access at any time directly through
        Google without asking our permission.
      </p>

      <h2>Retention</h2>
      <ul>
        <li>
          <strong>Prospect inquiries:</strong> kept for up to 24 months from last contact, then
          deleted.
        </li>
        <li>
          <strong>Client account data:</strong> kept for the life of the account and for 90 days
          after cancellation, so a returning client can be restored. Deleted after that.
        </li>
        <li>
          <strong>Client customer data:</strong> kept only as long as needed to run the configured
          request sequences and reporting, and deleted within 30 days of a client&apos;s deletion
          request or account closure.
        </li>
        <li>
          <strong>Consent and opt-out records:</strong> retained longer where required to
          demonstrate compliance with messaging regulations.
        </li>
        <li>
          <strong>Billing records:</strong> retained as long as tax and accounting law requires.
        </li>
      </ul>

      <h2>How to request deletion or access</h2>
      <p>
        Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with the subject line
        &ldquo;Data Request.&rdquo; Tell us what you want, whether that&apos;s a copy of your data,
        a correction, or deletion, plus enough information for us to find your records. We&apos;ll confirm receipt
        and complete the request within 30 days.
      </p>
      <p>
        If you&apos;re a customer of one of our clients rather than a client yourself, we&apos;ll
        process your request and let the relevant business know, since the underlying data is
        theirs.
      </p>

      <h2>Your privacy rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct, delete, or port
        your personal information, to opt out of its sale or sharing (we do not sell personal
        information), and to not be discriminated against for exercising these rights. Use the
        contact above to exercise any of them.
      </p>

      <h2>Security</h2>
      <p>
        We use encryption in transit, access controls limiting who on our side can view client
        data, and reputable infrastructure providers. No system is perfectly secure, and we
        won&apos;t claim otherwise. If a breach affects your data, we&apos;ll notify you as
        required by law.
      </p>

      <h2>Children</h2>
      <p>
        Our services are for businesses. We do not knowingly collect information from anyone under
        16. If you believe we have, contact us and we&apos;ll delete it.
      </p>

      <h2>Cookies</h2>
      <p>
        See our <Link href="/cookie-policy">Cookie Policy</Link> for what we set and how to
        control it.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If we make material changes, we&apos;ll update the date at the top of this page and notify
        active clients by email.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>{" "}
        or <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>.
      </p>
    </LegalPage>
  );
}
