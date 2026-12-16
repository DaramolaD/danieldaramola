import { ProjectCard } from "@/components/sections/ProjectCard";
import { projects } from "@/lib/projects";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Work",
  description:
    "Case studies from Daniel Daramola: a live land sales web app, fuel station software, a real estate platform and an agritech prototype.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <main id="main-content" className="bg-canvas py-12 md:py-16">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="mb-12 max-w-2xl">
          <h1 className="font-sans text-[clamp(2.25rem,5vw,4rem)] font-semibold tracking-[-0.035em] text-ink">
            Work
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Real estate, fuel-station and farming software I&apos;ve worked on,
            with what I built and what I learned on each.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </main>
  );
}
