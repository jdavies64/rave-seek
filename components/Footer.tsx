import Link from "next/link";
import Logo from "./Logo";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services-data";
import { industries } from "@/lib/industries-data";

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-accent text-white mt-24">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <div className="[&_a]:text-white [&_span]:text-white">
              <Logo />
            </div>
            <p className="mt-3 max-w-xs text-sm text-white/80">{siteConfig.tagline}</p>
            <p className="mt-4 text-sm">
              <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">
                {siteConfig.email}
              </a>
            </p>
            <p className="text-sm">
              <a href={siteConfig.phoneHref} className="hover:text-primary">
                {siteConfig.phone}
              </a>
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RaveSeek on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-white/40 hover:border-primary hover:text-primary"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0022 12z" />
                </svg>
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RaveSeek on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-white/40 hover:border-primary hover:text-primary"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 2 .2 2.4.4.6.2 1 .5 1.5 1 .4.4.7.9 1 1.5.2.4.3 1.2.4 2.4.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 2-.4 2.4-.2.6-.5 1-1 1.5-.4.4-.9.7-1.5 1-.4.2-1.2.3-2.4.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-2-.2-2.4-.4-.6-.2-1-.5-1.5-1-.4-.4-.7-.9-1-1.5-.2-.4-.3-1.2-.4-2.4C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-2 .4-2.4.2-.6.5-1 1-1.5.4-.4.9-.7 1.5-1 .4-.2 1.2-.3 2.4-.4 1.3-.1 1.7-.1 4.9-.1zM12 0C8.7 0 8.3 0 7 .1c-1.3.1-2.2.3-3 .6-.8.3-1.5.7-2.2 1.4C1.1 2.8.7 3.5.4 4.3c-.3.8-.5 1.7-.6 3C-.1 8.7-.1 9.1-.1 12.4s0 3.7.1 5c.1 1.3.3 2.2.6 3 .3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.7.5 3 .6 1.3.1 1.7.1 5 .1s3.7 0 5-.1c1.3-.1 2.2-.3 3-.6.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.7.6-3 .1-1.3.1-1.7.1-5s0-3.7-.1-5c-.1-1.3-.3-2.2-.6-3-.3-.8-.7-1.5-1.4-2.2C21.2 1.1 20.5.7 19.7.4c-.8-.3-1.7-.5-3-.6C15.7 0 15.3 0 12 0z" />
                  <circle cx="12" cy="12" r="3.2" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <p className="font-heading font-bold text-sm">Services</p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-primary">
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="hover:text-primary">
                  All Services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-heading font-bold text-sm">Industries</p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {industries.map((ind) => (
                <li key={ind.slug}>
                  <Link href={`/industries/${ind.slug}`} className="hover:text-primary">
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading font-bold text-sm">Company</p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>
                <Link href="/pricing" className="hover:text-primary">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-primary">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary">
                  About
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-primary">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-primary">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-primary">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-heading font-bold text-sm">Stay in the loop</p>
            <form
              action={siteConfig.leadFormEndpoint}
              method="post"
              encType="text/plain"
              className="mt-3 flex flex-col gap-2"
            >
              <input
                type="email"
                name="email"
                required
                placeholder="you@business.com"
                className="tap-target rounded-lg border-2 border-white/40 bg-transparent px-3 py-2 text-sm text-white placeholder:text-white/50 focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                className="tap-target rounded-lg border-2 border-white bg-white px-3 py-2 text-sm font-heading font-bold text-ink hover:bg-primary hover:text-white hover:border-primary"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-white/20 pt-6 text-xs text-white/70 space-y-3">
          <p>
            RaveSeek is not endorsed by, directly affiliated with, or sponsored by Google, Meta,
            Facebook, Instagram, or any other platform referenced on this site. All trademarks are
            the property of their respective owners.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-primary">
              Terms
            </Link>
            <Link href="/sms-terms" className="hover:text-primary">
              SMS Terms & Conditions
            </Link>
            <Link href="/cookie-policy" className="hover:text-primary">
              Cookie Policy
            </Link>
          </div>
          <p>© {new Date().getFullYear()} RaveSeek. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
