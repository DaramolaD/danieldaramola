import { Reveal } from "./Reveal";
import { TypeText } from "@/components/motion/TypeText";

export function Experience() {
  const experience = [
    {
      role: "Frontend Engineer",
      company: "TechBrokers (StationMag)",
      period: "Mar 2026 - Present",
      location: "Remote · Contract",
      body: "Built the fuel station platform for Sunbeth Energies: the dashboard structure, protected routes and typed data layer for 13 operational modules, using Axios and TanStack Query.",
      stack: ["Next.js", "React 19", "TypeScript", "TanStack Query", "Axios", "Tailwind CSS"],
    },
    {
      role: "Full-Stack Developer",
      company: "ISEYAA & Ministry of Culture",
      period: "2026",
      location: "Remote · Contract",
      body: "Developed a tourism and commerce marketplace covering business profiles, booking workflows, and marketplace listings. Implemented Flutterwave payments, session auth, and database migrations with a Python/FastAPI backend.",
      stack: ["Next.js", "TypeScript", "Python (FastAPI)", "PostgreSQL", "Flutterwave"],
    },
    {
      role: "Product Engineer",
      company: "GText Holdings (GText Projects)",
      period: "Dec 2024 - Jun 2026",
      location: "Full-Time",
      body: "Worked across real estate products including GTextLand, GTextSuite, and GTextPay, developing plot discovery interfaces, interactive maps, instalment checkouts, form validation, and investor reporting views.",
      stack: ["Next.js", "TypeScript", "TanStack Query", "React Hook Form", "Zod", "MongoDB"],
    },
    {
      role: "Frontend Developer",
      company: "Hex Company",
      period: "2023 - 2024",
      location: "Remote",
      body: "Developed modules for WorkIt, an HR platform: onboarding, recruitment and payroll.",
      stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    },
    {
      role: "Frontend Developer",
      company: "Dormot",
      period: "2023 - 2024",
      location: "Remote",
      body: "Built property management dashboards for managers, landlords and tenants.",
      stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    },
    {
      role: "Side project",
      company: "TransOpsync",
      period: "2026 - Present",
      location: "Personal · In my own time",
      body: "A logistics platform I'm building for small delivery businesses: company admin, dispatch, fleet tracking and order updates for customers.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    },
  ];

  return (
    <section id="experience" className="border-t border-border bg-canvas">
      <div className="mx-auto max-w-[1360px] px-6 py-20 md:px-10 md:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <h2 aria-label="Experience" className="font-sans text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.03em] text-ink">
                <TypeText text="Experience" />
              </h2>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-ink-soft">
                Contract, full-time and independent work since 2023.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ol className="relative space-y-9 border-l border-border pl-6 sm:pl-8">
              {experience.map((e, i) => (
                <Reveal key={e.company} delay={60 + i * 50}>
                  <li className="relative">
                    <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-3 w-3 rounded-full border-2 border-canvas bg-ink-muted" />

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-mono text-xs font-semibold text-ink">
                        {e.period}
                      </span>
                      <span className="text-ink-muted/50">·</span>
                      <span className="font-mono text-xs text-ink-muted">
                        {e.location}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
                      <h3 className="font-sans text-xl font-semibold tracking-tight text-ink">
                        {e.role}
                      </h3>
                      <span className="text-sm font-medium text-ink-muted">
                        · {e.company}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {e.body}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {e.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-border bg-white px-2 py-0.5 font-mono text-xs text-ink-soft"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
