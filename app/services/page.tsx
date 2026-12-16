import { Reveal } from "@/components/sections/Reveal";
import { services, engagementModels, workingProcess } from "@/lib/services";
import { siteConfig } from "@/lib/constants";
import { createMetadata } from "@/lib/seo";
import { TypeText } from "@/components/motion/TypeText";

export const metadata = createMetadata({
  title: "Services",
  description:
    "Full-stack engineering, FastAPI backends, Next.js frontends, SaaS product development, and operations dashboards by Daniel Daramola.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main id="main-content" className="pt-8 md:pt-12">
      {/* Hero Header */}
      <section className="mx-auto max-w-[1360px] px-6 pb-16 md:px-10 md:pb-24">
        <div className="max-w-4xl">
          <Reveal delay={80}>
            <h1 className="font-sans text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-ink">
              Services
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft md:text-lg">
              Full-stack development for web apps, dashboards and SaaS products, using React, Next.js, TypeScript, Node.js and Python.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="rounded-md border border-border bg-white px-3 py-1.5 text-sm text-ink-soft">
                {siteConfig.availability}
              </span>
              <a
                href={`mailto:${siteConfig.email}?subject=Project%20Inquiry`}
                className="text-sm font-medium text-ink underline-offset-4 hover:text-accent hover:underline"
              >
                Email me →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="border-t border-border bg-surface/30">
        <div className="mx-auto max-w-[1360px] px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <div className="max-w-2xl">
              <h2 aria-label="What I can help with" className="font-sans text-[clamp(1.875rem,3.5vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
                <TypeText text="What I can help with" />
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted md:text-base">
                Whether you&apos;re starting from scratch or need help with an existing product.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {services.map((service, idx) => (
              <Reveal key={service.id} delay={60 * (idx + 1)}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-border bg-canvas p-8 sm:p-10 transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5">
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-border/70 pb-5">
                      <span className="text-sm font-medium text-ink-muted">
                        {service.number}
                      </span>
                      <span className="rounded border border-border bg-white px-2.5 py-1 text-xs text-ink-muted">
                        {service.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-6 font-sans text-2xl font-semibold tracking-tight text-ink">
                      {service.title}
                    </h3>

                    <p className="mt-3.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {service.description}
                    </p>

                    {/* Best for pill */}
                    <div className="mt-5 rounded-lg border border-border/80 bg-surface/50 p-3 text-xs leading-relaxed text-ink-muted">
                      <strong className="font-semibold text-ink">Best for: </strong>
                      {service.bestFor}
                    </div>

                    {/* What you get */}
                    <div className="mt-6">
                      <h4 className="text-sm font-semibold text-ink">
                        What you get
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-muted">
                            <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent text-[10px] font-bold">
                              ✓
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Tech stack badges */}
                  <div className="mt-8 border-t border-border/60 pt-6">
                    <span className="text-sm text-ink-muted">
                      Tech:
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {service.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-ink-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="border-t border-border bg-canvas">
        <div className="mx-auto max-w-[1360px] px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <div className="max-w-2xl">
              <h2 aria-label="Ways to work together" className="font-sans text-[clamp(1.875rem,3.5vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
                <TypeText text="Ways to work together" />
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted md:text-base">
                Full-time, a fixed-scope build, or a shorter contract.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {engagementModels.map((model, i) => (
              <Reveal key={model.title} delay={80 * (i + 1)}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface/40 p-7 transition-colors hover:border-ink/20">
                  <div>
                    <span className="inline-block rounded bg-canvas-subtle px-2.5 py-1 text-xs font-medium text-ink-soft">
                      {model.period}
                    </span>
                    <h3 className="mt-4 font-sans text-xl font-semibold tracking-tight text-ink">
                      {model.title}
                    </h3>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-ink-muted">
                      {model.description}
                    </p>

                    <ul className="mt-6 space-y-2 border-t border-border/80 pt-5">
                      {model.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-ink-muted">
                          <span className="text-accent">·</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4">
                    <a
                      href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(model.title + " Inquiry")}`}
                      className="inline-flex items-center text-xs font-semibold text-accent hover:underline underline-offset-4"
                    >
                      Inquire about this model →
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The 4-Step Process */}
      <section className="border-t border-border bg-surface/20">
        <div className="mx-auto max-w-[1360px] px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <div className="max-w-2xl">
              <h2 aria-label="How a project runs" className="font-sans text-[clamp(1.875rem,3.5vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
                <TypeText text="How a project runs" />
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted md:text-base">
                Regular previews and weekly updates, from planning to launch.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workingProcess.map((item, idx) => (
              <Reveal key={item.step} delay={60 * (idx + 1)}>
                <div className="rounded-xl border border-border bg-canvas p-6 h-full flex flex-col justify-between">
                  <div>
                    <span className="text-sm font-medium text-ink-muted">
                      {item.step}
                    </span>
                    <h3 className="mt-3 font-sans text-lg font-semibold tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
