"use client";

import { siteConfig } from "@/lib/constants";
import { ExternalArrow } from "../ui/ExternalArrow";
import { useState } from "react";
import { trackEvent } from "@/lib/track";
import { TypeText } from "@/components/motion/TypeText";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      trackEvent("email_copied", { from: "footer" });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-border bg-[#181716] text-[#fdfbf7]"
    >
      <div className="mx-auto max-w-[1360px] px-6 py-20 md:px-10 md:py-28">
        <div>
          <h2 aria-label="Get in touch" className="max-w-3xl font-sans text-[clamp(2.25rem,5vw,4rem)] font-semibold tracking-[-0.035em] text-canvas">
            <TypeText text="Get in touch" />
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-canvas/75">
            I&apos;m available for full-time roles and contracts. Email me about
            the role or project, and I usually reply within 24 hours.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <a
              href={`mailto:${siteConfig.email}`}
              onClick={() => trackEvent("email_click", { from: "footer_button" })}
              className="inline-flex min-h-11 items-center gap-2.5 rounded-md bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Email me
              <span aria-hidden>→</span>
            </a>

            <button
              onClick={handleCopyEmail}
              type="button"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-canvas/25 bg-canvas/5 px-5 text-sm font-medium text-canvas/90 transition-colors hover:border-canvas hover:bg-canvas/10"
            >
              {copied ? "✓ Copied to clipboard" : "Copy email"}
            </button>
          </div>
        </div>

        <div className="mt-16 border-t border-canvas/15 pt-10 md:mt-20">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            <div>
              <div className="text-sm text-canvas/50">
                Email
              </div>
              <div className="mt-2 text-sm text-canvas/80">
                <a
                  href={`mailto:${siteConfig.email}`}
                  onClick={() => trackEvent("email_click", { from: "footer_link" })}
                  className="transition-colors hover:text-accent"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div>
              <div className="text-sm text-canvas/50">
                Location
              </div>
              <div className="mt-2 text-sm text-canvas/80">
                Remote · UTC+1
                <span className="block text-xs text-canvas/50">
                  Open to remote teams anywhere
                </span>
              </div>
            </div>

            <div>
              <div className="text-sm text-canvas/50">
                Elsewhere
              </div>
              <div className="mt-2 flex flex-wrap gap-4 text-sm text-canvas/80">
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-accent"
                >
                  GitHub
                  <ExternalArrow className="h-3 w-3 opacity-60" />
                </a>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-accent"
                >
                  LinkedIn
                  <ExternalArrow className="h-3 w-3 opacity-60" />
                </a>
                <a
                  href={siteConfig.social.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-accent"
                >
                  X
                  <ExternalArrow className="h-3 w-3 opacity-60" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-canvas/10 pt-8 text-xs text-canvas/40 sm:flex-row sm:items-center">
            <p>
              {`© ${new Date().getFullYear()} Daniel Daramola. Built with Next.js, React 19 & TypeScript.`}
            </p>
            <a
              href="#top"
              className="text-xs text-canvas/60 transition-colors hover:text-canvas"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
