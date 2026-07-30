"use client";

import { useEffect, useState } from "react";
import Button from "./Button";
import { siteConfig } from "@/lib/site-config";

export default function MobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 400);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t-2 border-ink bg-white p-3 lg:hidden transition-transform duration-200 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <Button href={siteConfig.demoLink} className="flex-1" size="md">
        Book a Demo
      </Button>
      <Button href={siteConfig.phoneHref} variant="secondary" className="flex-1" size="md">
        Call {siteConfig.phone}
      </Button>
    </div>
  );
}
