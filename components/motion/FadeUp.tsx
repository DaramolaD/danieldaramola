import type { ReactNode } from "react";

/**
 * FadeUp: a subtle fade and lift as the block scrolls into view.
 *
 * CSS only (see `.reveal` in globals.css). The content is in the HTML and
 * visible without JavaScript, so it can't hurt SEO, load time or first paint.
 * Browsers without scroll-driven animations, and people who prefer reduced
 * motion, simply see the content with no animation.
 *
 * `delay` and `y` are kept so existing call sites don't need to change.
 */
export function FadeUp({
  children,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return <div className={`reveal ${className}`.trim()}>{children}</div>;
}
