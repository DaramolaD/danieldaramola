export const siteConfig = {
  name: "Daniel Daramola",
  tagline:
    "Full-Stack Engineer · React · Next.js · TypeScript · Node.js · Python",
  description:
    "Full-stack engineer with 3+ years of experience building web apps and SaaS platforms for logistics, real estate, fuel stations and commerce. Next.js, Node.js and Python.",
  heroStatus: "Full-stack engineer",
  heroHeadline: {
    line1: "Full-stack engineer building web apps,",
    line2: "from real estate to fuel stations.",
  },
  heroBio:
    "I work end to end with Next.js, Node.js and Python, from the database to the screens people use every day. I've worked across real estate, logistics, fintech, HR and tourism, and I pick up new industries fast.",
  portraitCaption: "Daniel Daramola",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://danieldaramola.vercel.app",
  email: "dandaramola.d@gmail.com",
  availability: "Available for full-time roles and contracts",
  locationLine: "Remote · UTC+1 · Open to global opportunities",
  social: {
    linkedin: "https://www.linkedin.com/in/daramoladaniel/",
    x: "https://x.com/dantripled",
    github: "https://github.com/DaramolaD",
  },
} as const;

export const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;

export const footerLinks = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;
