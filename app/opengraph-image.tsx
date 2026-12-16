import { renderOgCard, ogSize } from "@/lib/og";

export const alt =
  "Daniel Daramola, full-stack engineer building web apps from real estate to fuel stations";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    eyebrow: "Available for full-time roles and contracts",
    title: "Full-stack engineer building web apps, from real estate to fuel stations.",
    subtitle: "Next.js, Node.js and Python, from the database to the screen.",
  });
}
