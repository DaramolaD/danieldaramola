import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/constants";
import type { ReactNode } from "react";

type CtaBandProps = {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  showAvailability?: boolean;
  className?: string;
};

export function CtaBand({
  id,
  eyebrow = "Work together",
  title,
  description,
  primaryLabel = "Start a conversation",
  primaryHref = `mailto:${siteConfig.email}`,
  secondaryLabel = "View selected work",
  secondaryHref = "/work",
  showAvailability = true,
  className = "",
}: CtaBandProps) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-heading` : undefined}
      className={`border-y border-border bg-canvas-subtle/40 py-16 md:py-24 ${className}`}
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow ? (
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {eyebrow}
            </p>
          ) : null}
          <h2
            id={id ? `${id}-heading` : undefined}
            className="mt-4 font-sans text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink"
          >
            {title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-muted md:text-lg">
            {description}
          </p>
          {showAvailability ? (
            <p className="mt-4 font-mono text-xs uppercase tracking-wider text-ink-soft">
              {siteConfig.availability}
            </p>
          ) : null}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
            <Button href={primaryHref}>{primaryLabel}</Button>
            {secondaryLabel && secondaryHref ? (
              <Button href={secondaryHref} variant="secondary">
                {secondaryLabel}
              </Button>
            ) : null}
          </div>
          <a
            href={primaryHref}
            className="mt-8 inline-block font-mono text-xs text-ink-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
          >
            {siteConfig.email}
          </a>
        </div>
      </div>
    </section>
  );
}
