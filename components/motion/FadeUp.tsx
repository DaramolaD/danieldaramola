import type { ReactNode } from "react";

/**
 * FadeUp: a short fade and lift the first time the block scrolls into view.
 * The animation itself lives in RevealOnScroll (mounted in the root layout);
 * this only marks the element. Content is never hidden in the HTML.
 *
 * `delay` is in seconds. `y` is kept so existing call sites don't change.
 */
export function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const ms = Math.min(Math.round(delay * 1000), 300);
  return (
    <div
      className={`reveal ${className}`.trim()}
      data-reveal-delay={ms || undefined}
    >
      {children}
    </div>
  );
}
