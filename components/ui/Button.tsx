import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "accent";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-canvas border border-ink hover:bg-accent hover:border-accent",
  secondary: "bg-white text-ink border border-border hover:border-ink",
  ghost: "bg-transparent text-ink border border-transparent hover:text-accent",
  accent:
    "bg-accent text-white border border-accent hover:bg-accent-hover hover:border-accent-hover",
};

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: Variant;
  href?: string;
};

export const buttonClasses = (variant: Variant = "primary", className = "") =>
  `inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium transition-colors ${variants[variant]} ${className}`;

export function Button({
  variant = "primary",
  className = "",
  href,
  children,
  ...props
}: ButtonProps) {
  const classes = buttonClasses(variant, className);

  if (href) {
    if (href.startsWith("http")) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
        </a>
      );
    }
    if (href.startsWith("mailto:")) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
