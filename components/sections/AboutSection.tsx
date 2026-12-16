import { FadeUp } from "@/components/motion/FadeUp";
import { TextLink } from "@/components/ui/TextLink";

const pillars = [
  {
    label: "Frontend",
    value: "React, Next.js, TypeScript, Tailwind CSS, Motion",
  },
  {
    label: "Backend and data",
    value: "Node.js, Python (FastAPI), PostgreSQL, Supabase, MongoDB",
  },
  {
    label: "Industries",
    value: "Real estate, fuel stations, logistics, tourism and commerce",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1360px] px-6 py-12 md:px-10 md:py-16"
    >
      <div className="max-w-3xl">
        <h1 className="font-sans text-[clamp(2.25rem,4.8vw,4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">
          About me
        </h1>

        <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-soft">
          <FadeUp>
            <p>
              I&apos;m Daniel Daramola, a full-stack engineer with 3+ years of
              experience building web apps for businesses, mostly in Next.js,
              Node.js and Python.
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p>
              I like work where the design matters as much as the system
              behind it: taking a design or a messy business process and
              turning it into software that people use every day without
              thinking about it.
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <div className="pt-2">
              <TextLink href="/#contact">Get in touch</TextLink>
            </div>
          </FadeUp>
        </div>

        <dl className="mt-12 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
          {pillars.map((item) => (
            <div key={item.label}>
              <dt className="text-sm font-semibold text-ink">{item.label}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
