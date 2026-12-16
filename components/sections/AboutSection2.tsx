"use client";

import Link from "next/link";
import { FadeUp } from "@/components/motion/FadeUp";
import { TypeText } from "@/components/motion/TypeText";

const workflow = [
  {
    title: "Understand",
    body: "Start with who uses it and the main job they need to get done.",
  },
  {
    title: "Structure",
    body: "Plan the data, the API and the screens before writing much code.",
  },
  {
    title: "Build",
    body: "Build it in small pieces and check each one on real devices.",
  },
  {
    title: "Ship and improve",
    body: "Fix the edge cases, check speed and SEO, and keep improving after launch.",
  },
];

const techGroups = [
  { label: "Frontend", items: "React, Next.js, TypeScript, Tailwind CSS, Motion" },
  { label: "Backend", items: "Node.js, Express, Python, FastAPI" },
  { label: "Data", items: "PostgreSQL, Supabase, MongoDB, REST APIs" },
  { label: "Tools", items: "Git, GitHub, VS Code, Postman, Vercel" },
];

// Home-page About: who I am and how I work. Project screenshots live only in
// the hero and Selected work, so none are repeated here.
export function AboutSection2() {
  return (
    <section id="about" className="border-t border-border bg-canvas">
      <div className="mx-auto max-w-[1360px] px-6 py-20 md:px-10 md:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <FadeUp className="lg:col-span-5">
            <h2 aria-label="About me" className="font-sans text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.03em] text-ink">
              <TypeText text="About me" />
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft">
              <p>
                I&apos;m Daniel. I&apos;ve spent the last 3+ years building web
                apps for businesses.
              </p>
              <p>
                I like owning a feature completely: the schema, the API and how
                it feels on a phone. When I start in a new industry, I learn how
                the work actually runs before I build anything.
              </p>
            </div>
            <Link
              href="/about"
              className="mt-6 inline-block text-sm font-medium text-ink underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              More about me →
            </Link>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-7">
            <h3 className="text-sm font-medium text-ink-muted">How I work</h3>
            <ol className="mt-4 grid gap-4 sm:grid-cols-2">
              {workflow.map((w, i) => (
                <li
                  key={w.title}
                  className="rounded-xl border border-border bg-white p-5"
                >
                  <h4 className="font-sans text-base font-semibold text-ink">
                    <span className="text-ink-muted">{i + 1}. </span>
                    {w.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {w.body}
                  </p>
                </li>
              ))}
            </ol>

            <h3 className="mt-10 text-sm font-medium text-ink-muted">
              What I use
            </h3>
            <dl className="mt-4 divide-y divide-border border-y border-border">
              {techGroups.map((group) => (
                <div
                  key={group.label}
                  className="grid gap-1 py-3.5 sm:grid-cols-4 sm:gap-6"
                >
                  <dt className="text-sm font-semibold text-ink">
                    {group.label}
                  </dt>
                  <dd className="text-sm text-ink-muted sm:col-span-3">
                    {group.items}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
