"use client";

import { useEffect } from "react";

/**
 * Starts scroll animations the first time an element comes into view.
 * Mounted once in the root layout.
 *
 * - `.reveal`: a short fade-up.
 * - `.type-scroll` (from TypeText): the heading types itself out.
 *
 * Why it's safe for SEO, load time and content:
 * - Nothing is hidden in the HTML or CSS. Without JavaScript, or before it
 *   loads, every element is simply visible.
 * - Elements already on screen when a page opens are never animated, so the
 *   first screen paints immediately. Off-screen headings are only hidden
 *   while they're off-screen, ready to type in.
 * - It never changes classes React controls (it uses a data attribute and
 *   the Web Animations API), and works in every modern browser.
 * - People who turn off animations in their device settings get none.
 */
export function RevealOnScroll() {
  useEffect(() => {
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const seen = new WeakSet<Element>();
    const checked = new WeakSet<Element>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          const isType = el.classList.contains("type-scroll");

          // First report: where does the element start?
          if (!checked.has(el)) {
            checked.add(el);
            if (entry.isIntersecting) {
              io.unobserve(el); // already visible: leave it alone
            } else if (isType) {
              el.dataset.type = "ready"; // off-screen: hide letters until it arrives
            }
            continue;
          }

          if (!entry.isIntersecting) continue;
          io.unobserve(el);

          if (isType) {
            el.dataset.type = "run";
            continue;
          }

          const delay = Number(el.dataset.revealDelay) || 0;
          el.animate(
            [
              { opacity: 0, transform: "translateY(24px)" },
              { opacity: 1, transform: "none" },
            ],
            {
              duration: 700,
              delay,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              fill: "backwards",
            },
          );
        }
      },
      { threshold: 0 },
    );

    const scan = () => {
      document.querySelectorAll(".reveal, .type-scroll").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };

    scan();
    // Pick up elements on pages opened later without a full reload.
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  return null;
}
