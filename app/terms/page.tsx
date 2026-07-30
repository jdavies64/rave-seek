import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "RaveSeek terms of service: what we provide, what we require of clients, billing and cancellation, acceptable use, and limitations of liability.",
  alternates: { canonical: `${siteConfig.url}/terms` },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" href="/terms" lastUpdated="July 30, 2026">
      <p>
        These terms govern your use of RaveSeek&apos;s website and services. By using our services
        you agree to them. Plain language where possible, because terms nobody reads protect
        nobody.
      </p>

      <h2>What we provide</h2>
      <p>
        RaveSeek provides review automation software and website design services to home service
        businesses. Review automation sends review requests and follow-ups to your completed
        customers, drafts replies for your approval, and reports on results. Website services are
        scoped per project in a separate written proposal.
      </p>

      <h2>Your account</h2>
      <ul>
        <li>You must provide accurate information and keep your login credentials secure.</li>
        <li>You&apos;re responsible for activity under your account.</li>
        <li>You must be authorized to act on behalf of the business you&apos;re signing up.</li>
        <li>
          You must have the right to contact the customers whose information you provide to us.
        </li>
      </ul>

      <h2>Free trial</h2>
      <p>
        New accounts get a 14-day free trial. No charge during the trial. If you cancel before the
        trial ends, you&apos;re never billed. If you don&apos;t cancel, your selected plan begins
        at the end of the trial and the first charge posts then.
      </p>

      <h2>Billing and cancellation</h2>
      <ul>
        <li>
          Plans are billed monthly or annually in advance, based on what you select at signup.
        </li>
        <li>
          <strong>There is no long-term contract.</strong> You can cancel at any time and
          you won&apos;t be billed again.
        </li>
        <li>
          Cancellation stops future billing. We don&apos;t prorate refunds for a partial month
          already paid, and your service runs through the end of the paid period.
        </li>
        <li>Annual plans can be cancelled at any time and run through the paid year.</li>
        <li>Plan changes take effect on your next billing date, prorated.</li>
        <li>
          If a payment fails we&apos;ll try again and let you know. Service may be paused if
          payment remains unresolved.
        </li>
      </ul>

      <h2>Acceptable use: review integrity</h2>
      <p>
        This section is not boilerplate. It&apos;s the core of what we will and won&apos;t do, and
        violating it is grounds for immediate termination.
      </p>
      <p>You may not use RaveSeek to:</p>
      <ul>
        <li>
          <strong>Gate reviews</strong>, meaning request reviews only from customers you expect to
          be satisfied, or screen customers by predicted sentiment before sending a request.
        </li>
        <li>
          Route customers to a private feedback form based on how they might rate you, instead of
          to the public review page.
        </li>
        <li>Offer payment, discounts, gifts, or any other incentive in exchange for a review.</li>
        <li>Write, script, dictate, or materially edit a customer&apos;s review.</li>
        <li>Request reviews for jobs that did not happen, or from people who were not customers.</li>
        <li>
          Upload contact information you don&apos;t have the right to use, or contact people who
          have opted out.
        </li>
        <li>Send messages that violate the TCPA, CAN-SPAM, or carrier rules.</li>
      </ul>
      <p>
        These practices violate Google&apos;s policies and the FTC&apos;s rule on consumer reviews.
        Our software is built so that every completed customer receives the same request pointed at
        the same public review page, and we will not configure it otherwise on request.
      </p>

      <h2>Your content and data</h2>
      <p>
        You retain ownership of your business information, customer lists, reviews, website
        content, and your Google Business Profile. You grant us the limited license needed to
        provide the services: sending messages on your behalf, drafting replies, and generating
        reports. See our <Link href="/privacy">Privacy Policy</Link> for how we handle it.
      </p>

      <h2>Third-party platforms</h2>
      <p>
        Our services connect to platforms we don&apos;t control, including Google. We&apos;re not
        responsible for their decisions, policy changes, outages, or actions they take on your
        account. Your relationship with those platforms is governed by their terms, and you remain
        responsible for complying with them.
      </p>
      <p>
        RaveSeek is not endorsed by, affiliated with, or sponsored by Google, Meta, or any other
        platform referenced on this site.
      </p>

      <h2>What we don&apos;t promise</h2>
      <p>
        We do not guarantee any specific number of reviews, any particular star rating, any search
        ranking, any volume of leads, or any revenue outcome. Review volume depends on your job
        volume and your customers&apos; choices. Search rankings are determined by Google, not by
        us. Any figure we discuss is an illustration, not a commitment.
      </p>
      <p>
        Services are provided &ldquo;as is&rdquo; and &ldquo;as available.&rdquo; We aim for
        reliable uptime but don&apos;t warrant uninterrupted or error-free service.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, RaveSeek is not liable for indirect, incidental,
        special, consequential, or punitive damages, or for lost profits, revenue, data, or
        business opportunity. Our total liability for any claim is limited to the amount you paid
        us in the 12 months before the claim arose.
      </p>

      <h2>Indemnification</h2>
      <p>
        You agree to indemnify RaveSeek against claims arising from your misuse of the services,
        your violation of the acceptable use section above, your violation of any law or platform
        policy, or your lack of rights to contact information you provided to us.
      </p>

      <h2>Termination</h2>
      <p>
        You can cancel any time. We may suspend or terminate an account that violates these terms,
        with notice where practical and immediately where a violation creates legal or platform
        risk. On termination, we stop sending messages on your behalf and handle your data as
        described in the Privacy Policy.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these terms. Material changes will be emailed to active clients and reflected
        in the date at the top of this page. Continued use after a change means you accept it.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the United States and the state in which RaveSeek
        is organized, without regard to conflict of law rules.
      </p>

      <h2>Contact</h2>
      <p>
        Questions: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or{" "}
        <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
      </p>
    </LegalPage>
  );
}
