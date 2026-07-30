import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 font-heading font-bold text-xl md:text-2xl text-ink ${className}`}
      aria-label="Rave Seek home"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white hard-shadow-sm text-lg">
        R
      </span>
      <span>
        Rave <span className="text-primary">Seek</span>
      </span>
    </Link>
  );
}
