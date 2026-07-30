"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import Button from "./Button";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services-data";

const navLinks = [
  { label: "Case Studies", href: "/case-studies" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Resources", href: "/resources" },
];

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-bg/95 backdrop-blur border-b-2 border-ink">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <Logo />

        <div className="hidden lg:flex items-center gap-6 font-heading font-semibold text-sm">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              className="flex items-center gap-1 py-2 hover:text-primary"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((v) => !v)}
            >
              Services
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            {servicesOpen && (
              <div className="absolute left-0 top-full w-64 rounded-xl border-2 border-ink bg-white p-2 hard-shadow">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="block rounded-lg px-3 py-2 hover:bg-primary-tint"
                  >
                    {s.name}
                  </Link>
                ))}
                <Link
                  href="/services"
                  className="block rounded-lg px-3 py-2 text-primary hover:bg-primary-tint"
                >
                  All Services
                </Link>
              </div>
            )}
          </div>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="py-2 hover:text-primary">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Button href={siteConfig.demoLink} size="md">
            Book a Demo
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Button href={siteConfig.demoLink} size="md" className="!px-4 !py-2 text-sm">
            Book a Demo
          </Button>
          <button
            aria-label="Open menu"
            className="tap-target flex h-11 w-11 items-center justify-center rounded-lg border-2 border-ink bg-white hard-shadow-sm"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg width="20" height="16" viewBox="0 0 20 16" fill="none" aria-hidden="true">
              <path d="M0 1H20M0 8H20M0 15H20" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden border-t-2 border-ink bg-white px-4 py-4 space-y-1 font-heading font-semibold">
          <p className="px-3 pt-2 pb-1 text-xs uppercase tracking-wide text-muted">Services</p>
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="block rounded-lg px-3 py-3 hover:bg-primary-tint"
              onClick={() => setMobileOpen(false)}
            >
              {s.name}
            </Link>
          ))}
          <div className="my-2 border-t border-ink/10" />
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-lg px-3 py-3 hover:bg-primary-tint"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
