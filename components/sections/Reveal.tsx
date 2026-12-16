import type { ReactNode } from "react";

/** Same as FadeUp: CSS-only reveal on scroll. See `.reveal` in globals.css. */
export function Reveal({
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
