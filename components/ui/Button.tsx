import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  children: ReactNode;
  external?: boolean;
  className?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-semibold tracking-wide rounded-lg transition-all duration-300 ease-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const variants = {
  primary:
    "bg-accent text-bone hover:bg-accent-hover hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "border border-carbon-700 bg-carbon-850/60 text-bone hover:border-bone/40 hover:bg-carbon-800 hover:-translate-y-0.5 active:translate-y-0",
  ghost: "text-bone-muted hover:text-bone",
};

const sizes = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  children,
  external = false,
  className = "",
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
