"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeUp } from "@/components/motion/FadeUp";
import type { Project } from "@/lib/projectsReal";
import { TypeText } from "@/components/motion/TypeText";

type Props = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: Props) {
  return (
    <FadeUp delay={0.06 * (index % 4)} y={20}>
      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white transition-colors hover:border-ink/30">
        <Link href={`/work/${project.slug}`} className="block">
          <div className="relative border-b border-border aspect-[16/10] overflow-hidden bg-canvas-subtle">
            <Image
              src={project.image}
              alt={project.imageAlt}
              width={1400}
              height={900}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </Link>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <p className="text-sm text-ink-muted">
              {project.tag} · {project.status}
            </p>

            <h3 className="mt-2.5 font-sans text-2xl font-semibold tracking-tight text-ink">
              <Link
                href={`/work/${project.slug}`}
                className="transition-colors hover:text-accent"
                    aria-label={project.name}
                  >
                    <TypeText text={project.name} speed={55} />
                  </Link>
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
              {project.summary}
            </p>
          </div>

          <div className="mt-6 border-t border-border pt-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-ink-soft">{project.role}</span>
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors group-hover:text-accent"
              >
                Read case study
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </FadeUp>
  );
}
