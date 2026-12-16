import Image from "next/image";
import Link from "next/link";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { projects } from "@/lib/projects";
import { TypeText } from "@/components/motion/TypeText";

// Every project is visible as a card; nothing is hidden behind a switcher.
// Order and visibility come from projectOrder in lib/projectsReal.ts.
export function ProjectGrid2() {
  return (
    <section id="work" className="border-t border-border bg-canvas">
      <div className="mx-auto max-w-[1360px] px-6 py-20 md:px-10 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 aria-label="Selected work" className="font-sans text-[clamp(2rem,4vw,3rem)] font-semibold tracking-[-0.03em] text-ink">
            <TypeText text="Selected work" />
          </h2>
          <Link
            href="/work"
            className="text-sm font-medium text-ink-soft underline-offset-4 transition-colors hover:text-accent hover:underline"
          >
            All projects →
          </Link>
        </div>

        <div className="mt-12 space-y-16 md:space-y-20">
          {projects.map((p) => (
            <article
              key={p.slug}
              className="reveal grid items-center gap-8 border-t border-border pt-12 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-12 md:pt-16"
            >
              <Link
                href={`/work/${p.slug}`}
                className="group block overflow-hidden rounded-xl border border-border bg-canvas-subtle lg:col-span-7"
              >
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  sizes="(max-width: 1024px) 100vw, 760px"
                  className="aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </Link>

              <div className="lg:col-span-5">
                <p className="text-sm text-ink-muted">
                  {p.tag} · {p.status}
                </p>

                <h3 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                  <Link
                    href={`/work/${p.slug}`}
                    className="transition-colors hover:text-accent"
                    aria-label={p.name}
                  >
                    <TypeText text={p.name} speed={55} />
                  </Link>
                </h3>

                <p className="mt-3 text-base leading-relaxed text-ink-soft">
                  {p.summary}
                </p>

                <p className="mt-5 text-sm text-ink">
                  <span className="text-ink-muted">My role: </span>
                  {p.role}
                </p>

                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-soft">
                  {p.impact.slice(0, 2).map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-muted"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 4).map((s) => (
                    <li
                      key={s}
                      className="rounded border border-border bg-white px-2 py-0.5 font-mono text-xs text-ink-soft"
                    >
                      {s}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-medium">
                  <Link
                    href={`/work/${p.slug}`}
                    className="text-ink underline-offset-4 transition-colors hover:text-accent hover:underline"
                  >
                    Read case study →
                  </Link>
                  {p.liveUrl ? (
                    <TrackedLink
                      href={p.liveUrl}
                      event="live_site_click"
                      eventParams={{ project: p.slug, from: "home_card" }}
                      className="text-ink-soft underline-offset-4 transition-colors hover:text-accent hover:underline"
                    >
                      Live site ↗
                    </TrackedLink>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
