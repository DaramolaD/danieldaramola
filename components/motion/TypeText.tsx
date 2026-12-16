import type { CSSProperties } from "react";

/**
 * TypeText: types a heading out letter by letter.
 *
 * - The real text is in the HTML, so search engines index it normally. Put
 *   the same text in the heading's aria-label so screen readers read it as
 *   one phrase rather than letter by letter.
 * - trigger="load": pure CSS, starts on first paint, no JavaScript. Use it for
 *   headings that are on screen when the page opens.
 * - trigger="scroll": RevealOnScroll starts it when the heading scrolls into
 *   view. Without JavaScript the text simply shows.
 * - Words never split across lines, and reduced-motion users see plain text.
 */
export function TypeText({
  text,
  trigger = "scroll",
  speed = 40,
  delay = 0,
  className = "",
}: {
  text: string;
  trigger?: "load" | "scroll";
  /** Milliseconds per letter. */
  speed?: number;
  /** Milliseconds before the first letter. */
  delay?: number;
  className?: string;
}) {
  let i = 0;
  const words = text.split(" ");

  return (
    <span
      className={`${trigger === "load" ? "type-load" : "type-scroll"} ${className}`.trim()}
      style={{ "--s": `${speed}ms`, "--d": `${delay}ms` } as CSSProperties}
    >
      {words.map((word, w) => (
        <span key={w}>
          <span className="whitespace-nowrap">
            {[...word].map((ch) => (
              <span
                key={i}
                className="ch"
                style={{ "--i": i++ } as CSSProperties}
              >
                {ch}
              </span>
            ))}
          </span>
          {w < words.length - 1 ? (
            <span className="ch" style={{ "--i": i++ } as CSSProperties}>
              {" "}
            </span>
          ) : null}
        </span>
      ))}
    </span>
  );
}
