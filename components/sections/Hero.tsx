import Image from "next/image";
import Link from "next/link";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/constants";
import montePlots from "@/public/project/montedoalecrim-plots.webp";
import { TypeText } from "@/components/motion/TypeText";

// The hero shows one flagship project. Browsing all projects happens in the
// Selected work section below, so it isn't repeated here.
const FEATURED = {
  name: "Monte do Alecrim",
  description: "Land sales web app, live",
  caseStudy: "/work/monte-do-alecrim",
  liveUrl: "https://montedoalecrim.vercel.app/",
  image: montePlots,
  alt: "Monte do Alecrim interactive plot map: aerial view of building plots coloured by availability, with a detail card for plot 06",
};

// Content uses plain CSS animation, so it is visible without waiting for JavaScript.
const HERO_SPEED = 28; // ms per letter

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-canvas">
      <div className="mx-auto max-w-[1360px] px-6 pt-12 pb-16 md:px-10 md:pt-16 md:pb-24">
        <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-sm text-ink-soft">
          <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden />
          {siteConfig.availability}
        </p>

        <h1
          id="hero-heading"
          aria-label={`${siteConfig.heroHeadline.line1} ${siteConfig.heroHeadline.line2}`}
          className="mt-6 max-w-6xl font-sans text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink"
        >
          <span className="block">
            <TypeText
              text={siteConfig.heroHeadline.line1}
              trigger="load"
              speed={HERO_SPEED}
            />
          </span>{" "}
          <span className="block text-ink-muted">
            <TypeText
              text={siteConfig.heroHeadline.line2}
              trigger="load"
              speed={HERO_SPEED}
              delay={siteConfig.heroHeadline.line1.length * HERO_SPEED + 120}
            />
          </span>
        </h1>

        <div className="mt-10 grid items-start gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <div
            style={{ animationDelay: "0.1s" }}
            className="animate-fade-up lg:col-span-5"
          >
            <p className="max-w-md text-base leading-relaxed text-ink-soft md:text-lg">
              {siteConfig.heroBio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href="/#work">
                See my work
                <span aria-hidden>→</span>
              </Button>
              <Button href="/#contact" variant="secondary">
                Get in touch
              </Button>
            </div>
          </div>

          <figure className="m-0 lg:col-span-7">
            <Link
              href={FEATURED.caseStudy}
              className="group block overflow-hidden rounded-xl border border-border bg-canvas-subtle shadow-[0_20px_50px_-24px_rgba(20,20,19,0.18)]"
            >
              <Image
                src={FEATURED.image}
                alt={FEATURED.alt}
                priority
                sizes="(max-width: 1024px) 100vw, 760px"
                className="aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
              />
            </Link>

            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm">
              <span className="text-ink">
                <span className="font-medium">{FEATURED.name}</span>
                <span className="text-ink-muted"> · {FEATURED.description}</span>
              </span>
              <span className="flex gap-4">
                <TrackedLink
                  href={FEATURED.liveUrl}
                  event="live_site_click"
                  eventParams={{ project: "monte-do-alecrim", from: "hero" }}
                  className="text-ink-soft underline-offset-4 transition-colors hover:text-accent hover:underline"
                >
                  Live site ↗
                </TrackedLink>
                <Link
                  href={FEATURED.caseStudy}
                  className="text-ink-soft underline-offset-4 transition-colors hover:text-accent hover:underline"
                >
                  Case study →
                </Link>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
