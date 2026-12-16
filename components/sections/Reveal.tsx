import type { ReactNode } from "react";

/** Same as FadeUp. `delay` accepts milliseconds (e.g. 80) or seconds (e.g. 0.1). */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const ms = Math.min(Math.round(delay > 1 ? delay : delay * 1000), 300);
  return (
    <div
      className={`reveal ${className}`.trim()}
      data-reveal-delay={ms || undefined}
    >
      {children}
    </div>
  );
}
