import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { getAdjacentProjects } from "@/lib/projects";
import type { Project } from "@/lib/projectsReal";
import { TypeText } from "@/components/motion/TypeText";

function Block({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`reveal border-t border-border pt-12 md:pt-16 ${className}`}>
      <h2
        aria-label={title}
        className="font-sans text-2xl font-semibold tracking-tight text-ink md:text-3xl"
      >
        <TypeText text={title} />
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm text-ink-muted">{label}</dt>
      <dd className="mt-1 text-base font-medium text-ink">{value}</dd>
    </div>
  );
}

// Case study layout (7 blocks): header → main image and numbers → the problem →
// what I built → screens → my role and stack → what I'd do differently.
export function ProjectDetail({ project }: { project: Project }) {
  const { prev, next } = getAdjacentProjects(project.slug);
  const screens = project.gallery ?? [];

  return (
    <article className="space-y-12 md:space-y-16">
      {/* Reading progress: CSS only, hidden where scroll timelines aren't supported */}
      <div className="read-progress" aria-hidden />

      {/* 1. Header */}
      <header>
        <Link
          href="/work"
          className="inline-flex min-h-10 items-center text-sm text-ink-muted transition-colors hover:text-accent"
        >
          ← All work
        </Link>

        <p className="mt-6 text-sm text-ink-muted">
          {project.tag} · {project.year}
        </p>
        <h1
          aria-label={project.name}
          className="mt-3 max-w-4xl font-sans text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
        >
          <TypeText text={project.name} trigger="load" speed={45} />
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">
          {project.summary}
        </p>

        <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6 lg:grid-cols-4">
          <MetaItem label="My role" value={project.role} />
          <MetaItem label="Timeline" value={project.timeline} />
          {project.client !== project.name ? (
            <MetaItem label="Built for" value={project.client} />
          ) : null}
          <MetaItem label="Status" value={project.status} />
        </dl>

        {project.liveUrl || project.repoUrl ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <TrackedLink
                href={project.liveUrl}
                event="live_site_click"
                eventParams={{ project: project.slug, from: "case_study" }}
                className={buttonClasses("primary")}
              >
                Visit live site ↗
              </TrackedLink>
            ) : null}
            {project.repoUrl ? (
              <Button href={project.repoUrl} variant="secondary">
                Source code
              </Button>
            ) : null}
          </div>
        ) : null}
      </header>

      {/* 2. Main image and key numbers */}
      <div>
        <figure className="m-0 overflow-hidden rounded-xl border border-border bg-canvas-subtle">
          <div className="relative aspect-video">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="(max-width: 1400px) 100vw, 1280px"
              className="object-cover object-top"
            />
          </div>
        </figure>

        {project.outcomes.length ? (
          <dl className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {project.outcomes.map((outcome) => (
              <div
                key={outcome.label}
                className="flex flex-col-reverse rounded-xl border border-border bg-white px-5 py-5"
              >
                <dt className="mt-1 text-sm text-ink-muted">{outcome.label}</dt>
                <dd className="font-sans text-3xl font-semibold tracking-tight text-ink">
                  {outcome.metric}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>

      {/* 3. The problem */}
      <Block title="The problem">
        <p className="max-w-3xl text-lg leading-relaxed text-ink-soft">
          {project.problem}
        </p>
      </Block>

      {/* 4. What I built */}
      <Block title="What I built">
        <ul className="grid gap-4 md:grid-cols-2">
          {project.highlights.map((item) => (
            <li
              key={item.title}
              className="rounded-xl border border-border bg-white p-6"
            >
              <h3 className="font-sans text-lg font-semibold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink-muted">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </Block>

      {/* 5. Screens */}
      {screens.length ? (
        <Block title="Screens">
          <div className="grid gap-6 md:grid-cols-2">
            {screens.map((item) => (
              <figure
                key={item.alt}
                className="reveal m-0 overflow-hidden rounded-xl border border-border bg-white"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="h-auto w-full object-cover object-top"
                />
              </figure>
            ))}
          </div>
        </Block>
      ) : null}

      {/* 6. My role and stack */}
      <Block title="What I did and the tools">
        <div className="grid gap-10 md:grid-cols-2">
          <ul className="space-y-2.5">
            {project.responsibilities.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-base leading-relaxed text-ink-soft"
              >
                <span
                  className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-ink-muted"
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap content-start gap-2">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded border border-border bg-white px-2.5 py-1 font-mono text-xs text-ink-soft"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </Block>

      {/* 7. What I'd do differently */}
      {project.learnings.length ? (
        <Block title="What I'd do differently">
          <ul className="max-w-3xl space-y-4">
            {project.learnings.map((item) => (
              <li
                key={item}
                className="border-l-2 border-border pl-4 text-base leading-relaxed text-ink-soft"
              >
                {item}
              </li>
            ))}
          </ul>
        </Block>
      ) : null}

      {/* Next / previous project */}
      <nav
        aria-label="Other case studies"
        className="grid gap-4 border-t border-border pt-12 sm:grid-cols-2 md:pt-16"
      >
        {prev ? (
          <Link
            href={`/work/${prev.slug}`}
            className="group rounded-xl border border-border bg-white p-5 transition-colors hover:border-ink/30"
          >
            <span className="text-sm text-ink-muted">Previous project</span>
            <span className="mt-1 block text-lg font-semibold text-ink group-hover:text-accent">
              ← {prev.name}
            </span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next ? (
          <Link
            href={`/work/${next.slug}`}
            className="group rounded-xl border border-border bg-white p-5 text-right transition-colors hover:border-ink/30"
          >
            <span className="text-sm text-ink-muted">Next project</span>
            <span className="mt-1 block text-lg font-semibold text-ink group-hover:text-accent">
              {next.name} →
            </span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
