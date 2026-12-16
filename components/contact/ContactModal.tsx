"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useContactModal } from "@/components/contact/ContactModalContext";
import { siteConfig } from "@/lib/constants";
import { trackEvent } from "@/lib/track";

type Status = "idle" | "sending" | "sent" | "error";

// Formspree form ID, e.g. "xyzabcde" from https://formspree.io/f/xyzabcde
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;
const FAILED = "Your message couldn't be sent.";

const ease = [0.22, 1, 0.36, 1] as const;

const fieldClass =
  "mt-2 w-full rounded-sm border border-border bg-white px-3.5 py-3 text-sm text-ink shadow-[inset_0_1px_2px_rgba(26,26,26,0.04)] outline-none transition-[border-color,box-shadow] placeholder:text-ink-muted/60 focus:border-accent/50 focus:ring-2 focus:ring-accent/15";

export function ContactModal() {
  const { isOpen, subject, close } = useContactModal();
  const reducedMotion = useReducedMotion();
  const titleId = useId();
  const descId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [messageSubject, setMessageSubject] = useState(subject);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot, stays empty for people
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Reset the subject each time the modal opens (adjusting state during
  // render instead of in an effect avoids an extra render pass).
  const [wasOpen, setWasOpen] = useState(isOpen);
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      setMessageSubject(subject);
      if (status !== "sending") setStatus("idle");
    }
  }

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    const timer = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>("input, textarea")?.focus();
    }, 120);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(timer);
    };
  }, [isOpen, close]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (status === "sending") return;
      setStatus("sending");
      setErrorMessage("");

      try {
        if (!FORMSPREE_ID) throw new Error(FAILED);
        if (website) {
          // Honeypot filled in: almost certainly a bot. Pretend it worked.
          setStatus("sent");
          return;
        }

        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email, // Formspree uses this as the reply-to address
            message,
            _subject: `[Portfolio] ${messageSubject || `Message from ${name || email}`}`,
            _gotcha: website,
          }),
        });

        if (!res.ok) {
          const data = (await res.json().catch(() => ({}))) as {
            errors?: { message?: string }[];
          };
          throw new Error(data.errors?.[0]?.message || FAILED);
        }

        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
        trackEvent("contact_form_sent");
      } catch (err) {
        setStatus("error");
        setErrorMessage(
          err instanceof Error && err.message ? err.message : FAILED,
        );
        trackEvent("contact_form_failed");
      }
    },
    [name, email, message, messageSubject, website, status],
  );

  const transition = reducedMotion
    ? { duration: 0.01 }
    : { duration: 0.4, ease };

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6">
          <motion.button
            type="button"
            className="absolute inset-0 bg-ink/35 backdrop-blur-[4px]"
            aria-label="Close contact form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={transition}
            onClick={close}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descId}
            className="relative z-10 flex max-h-[min(92dvh,100dvh)] w-full max-w-lg flex-col overflow-hidden rounded-t-xl border border-border bg-canvas shadow-[0_28px_80px_-24px_rgba(26,26,26,0.35)] sm:max-h-[min(88dvh,40rem)] sm:rounded-xl"
            initial={{ opacity: 0, y: reducedMotion ? 0 : 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : 20 }}
            transition={transition}
          >
            {/* Sticky header */}
            <div className="shrink-0 border-b border-border bg-canvas px-5 py-5 sm:px-6">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink-muted">
                    Get in touch
                  </p>
                  <h2
                    id={titleId}
                    className="mt-2 font-sans text-[clamp(1.5rem,4vw,1.875rem)] font-semibold leading-tight tracking-tight text-ink"
                  >
                    Start a conversation
                  </h2>
                  <p className="mt-2 text-sm text-ink-muted">
                    {siteConfig.availability}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-white text-ink shadow-sm transition-colors hover:border-ink/20 hover:bg-surface"
                  aria-label="Close"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden
                  >
                    <path
                      d="M1 1L13 13M13 1L1 13"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Scrollable body */}
            <form
              onSubmit={handleSubmit}
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6 sm:py-6">
                <p
                  id={descId}
                  className="text-sm leading-relaxed text-ink-muted"
                >
                  Tell me about the role or project. Your message comes straight
                  to my inbox, and I usually reply within 24 hours.
                </p>

                <div className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block sm:col-span-1">
                      <span className="text-sm font-medium text-ink">
                        Name
                      </span>
                      <input
                        type="text"
                        name="name"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={fieldClass}
                        placeholder="Your name"
                      />
                    </label>
                    <label className="block sm:col-span-1">
                      <span className="text-sm font-medium text-ink">
                        Email <span className="text-accent">*</span>
                      </span>
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={fieldClass}
                        placeholder="you@company.com"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-sm font-medium text-ink">
                      Subject
                    </span>
                    <input
                      type="text"
                      name="subject"
                      value={messageSubject}
                      onChange={(e) => setMessageSubject(e.target.value)}
                      className={fieldClass}
                    />
                  </label>

                  <label className="block">
                    <span className="text-sm font-medium text-ink">
                      Message <span className="text-accent">*</span>
                    </span>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className={`${fieldClass} min-h-[7.5rem] resize-y`}
                      placeholder="What's the role or project, and when would you like to start?"
                    />
                  </label>

                  {/* Honeypot: hidden from people and screen readers, bots fill it in */}
                  <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                    <label>
                      Website
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </label>
                  </div>
                </div>

                <div aria-live="polite" className="mt-5 text-sm">
                  {status === "sent" ? (
                    <p className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-900">
                      Thanks, your message has been sent. I&apos;ll get back to
                      you soon.
                    </p>
                  ) : null}
                  {status === "error" ? (
                    <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-red-900">
                      {errorMessage} Please email me directly at{" "}
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="font-medium underline underline-offset-2"
                      >
                        {siteConfig.email}
                      </a>
                      .
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Sticky footer */}
              <div className="shrink-0 border-t border-border bg-canvas px-5 py-4 sm:px-6 sm:py-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-md border border-ink bg-ink px-5 text-sm font-medium text-canvas transition-colors hover:border-accent hover:bg-accent disabled:cursor-wait disabled:opacity-60 sm:w-auto"
                  >
                    {status === "sending" ? "Sending…" : "Send message"}
                  </button>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-center text-sm text-ink-muted underline-offset-4 transition-colors hover:text-accent hover:underline sm:text-left"
                    onClick={() => trackEvent("email_click", { from: "contact_form" })}
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
