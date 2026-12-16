import { AboutSection2 } from "@/components/sections/AboutSection2";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { MarqueeBar } from "@/components/sections/MarqueeBar";
import { ProjectGrid2 } from "@/components/sections/ProjectGrid2";

// Each section has one job: Hero (who) → Work (01) → About (02) →
// Experience (03). Contact is rendered by the root layout on every page.
export default function Home() {
  return (
    <main id="main-content" className="overflow-x-clip">
      <Hero />
      <MarqueeBar />
      <ProjectGrid2 />
      <AboutSection2 />
      <Experience />
    </main>
  );
}
