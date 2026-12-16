"use client";

import { FadeUp } from "@/components/motion/FadeUp";
import { TypeText } from "@/components/motion/TypeText";

const decisions = [
  {
    context: "StationMag · Multi-role operations",
    title: "Role-based access and modular dashboards",
    problem:
      "Station operators, supervisors and admins each needed their own workflows without seeing controls meant for someone else.",
    decision:
      "Separate access by role and split the app into clear operational modules.",
    implementation:
      "Protected routes, role-aware navigation and typed data hooks across 13+ modules, using Next.js, TypeScript and TanStack Query.",
  },
  {
    context: "GTextSuite & ISEYAA · Complex forms",
    title: "Schema-driven forms and validation",
    problem:
      "Multi-step property onboarding, instalment checkouts and media uploads break easily when validation is scattered across components.",
    decision:
      "Define each form's rules in one schema and connect it directly to the form and its error messages.",
    implementation:
      "React Hook Form with Zod schemas, reusable field components and clear errors before anything is sent to the API.",
  },
  {
    context: "TransOpsync · SaaS architecture",
    title: "Keeping each customer's data separate",
    problem:
      "Independent delivery businesses share one platform but must never see each other's orders, fleets or dispatchers.",
    decision:
      "Build the separation into the database and queries from day one instead of adding it later.",
    implementation:
      "PostgreSQL schemas in Supabase with tenant-scoped tables, role mappings and modular service boundaries.",
  },
];

export function ValuesSection() {
  return (
    <section
      id="decisions"
      aria-labelledby="decisions-heading"
      className="border-t border-border bg-canvas"
    >
      <div className="mx-auto max-w-[1360px] px-6 py-20 md:px-10 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <FadeUp>
            <h2
              id="decisions-heading" aria-label="Engineering decisions" className="max-w-2xl font-sans text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.03em] text-ink">
              <TypeText text="Engineering decisions" />
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="max-w-md text-base leading-relaxed text-ink-soft">
              Three problems from my projects and how I handled them.
            </p>
          </FadeUp>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {decisions.map((item, i) => (
            <FadeUp key={item.title} delay={0.08 + i * 0.06}>
              <article className="flex h-full flex-col rounded-xl border border-border bg-white p-7 transition-colors hover:border-ink/30">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-ink-muted">{item.context}</span>
                </div>

                <h3 className="mt-4 font-sans text-xl font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>

                <dl className="mt-5 space-y-4 border-t border-border pt-5 text-sm leading-relaxed">
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">
                      Problem
                    </dt>
                    <dd className="mt-1 text-ink-soft">{item.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">
                      Decision
                    </dt>
                    <dd className="mt-1 font-medium text-ink">{item.decision}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">
                      How
                    </dt>
                    <dd className="mt-1 text-ink-muted">{item.implementation}</dd>
                  </div>
                </dl>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
