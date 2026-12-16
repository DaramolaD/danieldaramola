import { AboutSection } from "@/components/sections/AboutSection";
import { ValuesSection } from "@/components/sections/ValuesSection";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About",
  description:
    "Daniel Daramola | Software engineer building web applications, SaaS platforms and business systems across real estate, fuel operations, logistics and commerce.",
  path: "/about",
});

// The contact section is rendered by the root layout, so no extra CTA here.
export default function AboutPage() {
  return (
    <main id="main-content" className="pt-8">
      <AboutSection />
      <ValuesSection />
    </main>
  );
}
