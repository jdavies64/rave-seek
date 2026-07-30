import { siteConfig } from "@/lib/site-config";
import { industries } from "@/lib/industries-data";
import Link from "next/link";

export default function LeadForm({
  heading = "Not ready to book a call? Tell us what's going on.",
  subheading = "One of us will reply personally, usually the same day.",
}: {
  heading?: string;
  subheading?: string;
}) {
  return (
    <div className="rounded-2xl border-2 border-ink bg-white p-6 hard-shadow md:p-8">
      <h3 className="font-heading text-xl font-bold md:text-2xl">{heading}</h3>
      <p className="mt-1 text-sm text-body-text">{subheading}</p>

      {/* Swap action to the real GHL webhook when it exists — see SETUP_TODO.md */}
      <form
        action={siteConfig.leadFormEndpoint}
        method="post"
        encType="text/plain"
        className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-sm font-semibold text-ink">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="tap-target rounded-lg border-2 border-ink px-3 py-2 focus:border-primary focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="business" className="text-sm font-semibold text-ink">
            Business Name
          </label>
          <input
            id="business"
            name="business"
            type="text"
            required
            className="tap-target rounded-lg border-2 border-ink px-3 py-2 focus:border-primary focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="industry" className="text-sm font-semibold text-ink">
            Industry
          </label>
          <select
            id="industry"
            name="industry"
            required
            defaultValue=""
            className="tap-target rounded-lg border-2 border-ink px-3 py-2 focus:border-primary focus:outline-none"
          >
            <option value="" disabled>
              Select your trade
            </option>
            {industries.map((ind) => (
              <option key={ind.slug} value={ind.name}>
                {ind.name}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="phone" className="text-sm font-semibold text-ink">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="tap-target rounded-lg border-2 border-ink px-3 py-2 focus:border-primary focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1 sm:col-span-2">
          <label htmlFor="email" className="text-sm font-semibold text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="tap-target rounded-lg border-2 border-ink px-3 py-2 focus:border-primary focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1 sm:col-span-2">
          <label htmlFor="headache" className="text-sm font-semibold text-ink">
            What&apos;s your biggest headache with reviews right now?
          </label>
          <textarea
            id="headache"
            name="headache"
            rows={3}
            className="rounded-lg border-2 border-ink px-3 py-2 focus:border-primary focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2 flex items-start gap-3">
          <input
            id="sms-consent"
            name="smsConsent"
            type="checkbox"
            required
            defaultChecked={false}
            className="mt-1 h-5 w-5 shrink-0 accent-primary"
          />
          <label htmlFor="sms-consent" className="text-xs text-body-text">
            By checking this box, I agree to receive text messages from RaveSeek about my
            inquiry and account. Message and data rates may apply. Message frequency varies.
            Reply STOP to opt out at any time. See our{" "}
            <Link href="/sms-terms" className="underline hover:text-primary">
              SMS Terms &amp; Conditions
            </Link>
            .
          </label>
        </div>

        <button
          type="submit"
          className="tap-target sm:col-span-2 rounded-xl border-2 border-ink bg-primary px-6 py-3 font-heading font-bold text-white hard-shadow hover:bg-primary-hover"
        >
          Send It
        </button>
      </form>
    </div>
  );
}
