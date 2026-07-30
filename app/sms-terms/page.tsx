import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "SMS Terms & Conditions",
  description:
    "RaveSeek SMS program terms: what messages we send, how consent works, message frequency, rates, and how to opt out by replying STOP.",
  alternates: { canonical: `${siteConfig.url}/sms-terms` },
};

export default function SmsTermsPage() {
  return (
    <LegalPage title="SMS Terms & Conditions" href="/sms-terms" lastUpdated="July 30, 2026">
      <p>
        These terms govern text messages sent by RaveSeek, both to our own clients and prospects,
        and to our clients&apos; customers on their behalf.
      </p>

      <h2>Program description</h2>
      <p>RaveSeek operates two distinct kinds of messaging:</p>
      <ul>
        <li>
          <strong>RaveSeek account and inquiry messages.</strong> If you submit a form on this site
          and check the consent box, we may text you about your inquiry, your demo booking, or your
          RaveSeek account.
        </li>
        <li>
          <strong>Review requests sent on behalf of a client business.</strong> If you had a job
          completed by a home service business that uses RaveSeek, that business may send you a
          request to review the work. The message identifies the business, not RaveSeek.
        </li>
      </ul>

      <h2>Consent</h2>
      <p>
        We do not send messages to anyone who has not affirmatively opted in. Every form on this
        site that collects a phone number includes a consent checkbox that is{" "}
        <strong>unchecked by default</strong> and must be checked by you. The consent language
        reads:
      </p>
      <p className="rounded-xl border-2 border-ink bg-white p-4 text-sm">
        &ldquo;By checking this box, I agree to receive text messages from RaveSeek about my
        inquiry and account. Message and data rates may apply. Message frequency varies. Reply STOP
        to opt out at any time.&rdquo;
      </p>
      <p>
        <strong>Consent is not a condition of purchase.</strong> You can become a RaveSeek client,
        book a demo, or contact us without agreeing to receive texts. Call{" "}
        <a href={siteConfig.phoneHref}>{siteConfig.phone}</a> or email{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> instead.
      </p>
      <p>
        For review requests sent on behalf of a client business, the consent basis is the existing
        business relationship created when you hired that business and they completed work for you.
        Those messages are transactional follow-ups tied to a specific completed job, sent once
        with at most one follow-up.
      </p>

      <h2>Message frequency</h2>
      <p>
        Message frequency varies. For review requests, expect one message after your job is
        complete and at most one follow-up if you don&apos;t respond. For RaveSeek account or
        inquiry messages, frequency depends on your conversation with us and is typically only a
        handful of messages.
      </p>

      <h2>Cost</h2>
      <p>
        <strong>Message and data rates may apply.</strong> RaveSeek does not charge you for
        messages, but your mobile carrier&apos;s standard rates for text messages and data apply
        based on your plan.
      </p>

      <h2>How to opt out</h2>
      <p>
        <strong>Reply STOP to any message</strong> to be removed immediately. You&apos;ll get one
        confirmation message and then nothing further. You can also reply UNSUBSCRIBE, CANCEL,
        END, or QUIT.
      </p>
      <p>
        Opting out of review requests from one business does not opt you out of messages from a
        different business that happens to use the same platform, since each business runs its own
        messaging. To be removed everywhere in our systems, email{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> and say so.
      </p>

      <h2>How to get help</h2>
      <p>
        <strong>Reply HELP to any message</strong> for support information, or contact us directly
        at <a href={siteConfig.phoneHref}>{siteConfig.phone}</a> or{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>

      <h2>Supported carriers</h2>
      <p>
        Messaging is supported on major US carriers including AT&amp;T, Verizon Wireless,
        T-Mobile, and their affiliated networks. Carriers are not liable for delayed or
        undelivered messages.
      </p>

      <h2>Privacy</h2>
      <p>
        We do not sell, rent, or share mobile phone numbers or SMS consent data with third parties
        or affiliates for their own marketing purposes. Numbers are shared only with the messaging
        infrastructure providers that transmit messages on our behalf. See our{" "}
        <Link href="/privacy">Privacy Policy</Link> for full detail.
      </p>

      <h2>What we will never text you about</h2>
      <p>
        Review requests we send on a client&apos;s behalf ask for an honest review and link to a
        public review page. They never offer payment, discounts, or any other incentive in exchange
        for a review, never ask you to rate your experience privately first, and never route you
        somewhere other than the public review page based on how you might rate the work. Every
        customer whose job was completed gets the same message and the same link.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms. Material changes will be reflected in the date at the top of
        this page.
      </p>

      <h2>Contact</h2>
      <p>
        RaveSeek · <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> ·{" "}
        <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
      </p>
    </LegalPage>
  );
}
