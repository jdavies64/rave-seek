import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline";
type Size = "md" | "lg";

const base =
  "tap-target inline-flex items-center justify-center gap-2 rounded-xl font-heading font-bold transition-transform hover:-translate-y-0.5 active:translate-y-0 border-2 border-ink";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white hard-shadow hover:bg-primary-hover",
  secondary: "bg-white text-ink hard-shadow hover:bg-primary-tint",
  outline: "bg-transparent text-ink border-ink hover:bg-white",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-3 text-sm md:text-base",
  lg: "px-7 py-4 text-base md:text-lg",
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  type = "button",
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    return (
      <Link
        href={href}
        className={classes}
        target={isExternal && href.startsWith("http") ? "_blank" : undefined}
        rel={isExternal && href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
