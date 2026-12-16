import { renderOgCard, ogSize } from "@/lib/og";
import { getProject, projects } from "@/lib/projects";

export const alt = "Case study by Daniel Daramola";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  return renderOgCard({
    eyebrow: project ? `Case study · ${project.tag}` : "Case study",
    title: project?.name ?? "Daniel Daramola",
    subtitle: project?.summary ?? "Full-stack engineer",
  });
}
