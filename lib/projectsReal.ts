import projectSytemap from "@/public/project/gtextlandhomescreen.png";
import projectSytemapOverview from "@/public/project/gtextlandoverview.png";
import projectSytemaplayout from "@/public/project/gtextlandlayout.png";
import projectSytemapDesign from "@/public/project/gtextlanddesign.png";
import projectSytemapEditPlot from "@/public/project/editestatPlot.png";
import projectSytemapMapLayout from "@/public/project/gtextlandmaplayout.png";
import projectStationMag from "@/public/project/stationmag.png";
import projectStationMagOverview from "@/public/project/stationMagOverview.png";
import projectStationMagAllStation from "@/public/project/allStations.png";
import projectStationMag2 from "@/public/project/stationMag2.png";
import projectStationMag3 from "@/public/project/stationMag3.png";
import projectEstateOS from "@/public/project/project-fintech.jpg";
import projectGTextFarm from "@/public/project/gtextFarm.png";
import projectMonteHero from "@/public/project/montedoalecrim-hero.webp";
import projectMontePlots from "@/public/project/montedoalecrim-plots.webp";
import projectMonteLocation from "@/public/project/montedoalecrim-location.webp";
import projectMontePayment from "@/public/project/montedoalecrim-payment.webp";
import projectMonteVerify from "@/public/project/montedoalecrim-verify.webp";
import projectMonteDayHere from "@/public/project/montedoalecrim-dayhere.webp";

import { StaticImageData } from "next/image";

export type Project = {
  slug: string;

  // Card data
  tag: string;
  name: string;
  tagline: string;
  problem: string;
  image: StaticImageData;
  year: string;
  timeline: string;
  client: string;
  status: string;

  // Case study data
  role: string;
  stack: string[];
  impact: string[];

  overview: string[];
  challenge: string[];

  approach: {
    title: string;
    body: string;
  }[];

  features: string[];

  outcomes: {
    metric: string;
    label: string;
  }[];

  learnings: string[];

  // Project detail compatibility
  title: string;
  summary: string;
  kind: string;
  team: string;
  solution: string;

  responsibilities: string[];

  techStack: string[];

  highlights: {
    title: string;
    body: string;
  }[];

  phases: {
    title: string;
    description: string;
  }[];

  imageAlt: string;

  n: string;

  liveUrl?: string;
  repoUrl?: string;

  gallery?: {
    image: StaticImageData;
    alt: string;
  }[];
};

const allProjects: Project[] = [
  {
    slug: "sytemap",

    tag: "Real estate platform",

    name: "Sytemap",

    title: "Sytemap Real Estate Operations Platform",

    tagline:
      "Estate agents and buyers had no shared system, with deals happening mostly over phone calls and WhatsApp. Built a multi-role platform unifying plot discovery, instalment checkouts, and document management across buyers, agents, managers, and admins.",

    summary: "A real estate platform where buyers find and pay for plots, and agents, managers and admins run estates, commissions and documents.",

    problem: "Agents and buyers had no shared system. Deals ran over phone calls and WhatsApp, so plot availability, payments and documents were hard to keep track of.",

    role: "Product engineer (frontend)",

    team: "GText Land / GText Projects",

    client: "GText Land / GText Projects",

    kind: "Real Estate SaaS",

    year: "2026",

    timeline: "July 2025 - July 2026",

    status: "MVP",

    image: projectSytemap,

    imageAlt: "Sytemap real estate operations dashboard",

    gallery: [
      {
        image: projectSytemapMapLayout,
        alt: "Sytemap interactive estate map showing property locations and plot layout information",
      },
      {
        image: projectSytemapDesign,
        alt: "Sytemap estate design and property planning interface",
      },
      {
        image: projectSytemapOverview,
        alt: "Sytemap real estate operations overview dashboard",
      },
      {
        image: projectSytemaplayout,
        alt: "Sytemap estate layout showing available plots and development structure",
      },
      {
        image: projectSytemapEditPlot,
        alt: "Sytemap plot editing interface for updating estate plot details and availability",
      },
    ],

    stack: [
      "Next.js 15",

      "React 19",

      "TypeScript",

      "Tailwind CSS",

      "TanStack Query",

      "Zustand",

      "Axios",

      "React Hook Form",

      "Zod",

      "PostgreSQL",

      "Leaflet",

      "REST API",
    ],

    techStack: [
      "Next.js 15",

      "React 19",

      "TypeScript",

      "TanStack Query",

      "Zustand",

      "Axios",

      "React Hook Form",

      "Zod",

      "Leaflet",

      "REST API",
    ],

    impact: [
      "Built plot discovery on an estate map, with instalment checkout and document generation",
      "Set up role-based access for 5 user types, each seeing only their own data",
      "Moved agent and buyer deals from WhatsApp into one shared workflow"
    ],

    overview: [
      "Sytemap is a real estate operations portal designed to centralize estate discovery, plot management, client purchasing, payments, legal documents and internal administration.",

      "The platform supports different operational roles including clients, administrators, agents, accountants and legal teams through dedicated workflows and dashboards.",

      "My contribution focused on frontend architecture, API integration, authentication flows, dashboard development, reusable components and interactive property experiences.",
    ],

    challenge: [
      "Property teams were managing estate information, customer interactions, payments and documentation across multiple disconnected systems.",

      "The platform required different experiences for different users while maintaining consistent data flow and secure access control.",

      "Real estate transactions required more than property listings; users needed plot selection, invoices, payment tracking and document workflows.",
    ],

    solution:
      "Built a scalable real estate operations interface with role-based dashboards, typed API communication, property exploration tools, plot workflows, payment experiences and administrative management systems.",

    approach: [
      {
        title: "Role-based product architecture",

        body: "Created separate operational experiences for clients, agents, administrators, accountants and legal users instead of forcing every user into one dashboard.",
      },

      {
        title: "Typed API integration",

        body: "Implemented reusable API clients, React Query workflows and structured data models to keep frontend communication predictable and scalable.",
      },

      {
        title: "Interactive property experience",

        body: "Implemented estate maps, plot exploration, property details and purchasing flows to make real estate transactions easier to understand.",
      },

      {
        title: "Reusable dashboard system",

        body: "Built shared tables, cards, filters, modals and navigation patterns used across different operational areas.",
      },
    ],

    features: [
      "Public estate discovery",

      "Estate detail pages",

      "Plot management",

      "Client dashboard",

      "Agent referral and commission workflows",

      "Accountant finance dashboard",

      "Legal document workflow",

      "Interactive estate maps",

      "Invoice and payment confirmation",

      "Role-based access management",
    ],

    responsibilities: [
      "Frontend architecture",
      "API integration",
      "Dashboards for each role",
      "Login and permissions",
      "Property and plot screens"
    ],

    highlights: [
      {
        title: "Estate map",
        body: "Buyers browse estates on a map, see plot boundaries and choose an available plot."
      },
      {
        title: "Buying a plot",
        body: "Cart, invoices, instalment payments and the documents that go with each purchase."
      },
      {
        title: "A dashboard for each role",
        body: "Separate views for clients, agents, admins, accountants and legal, built from shared components."
      }
    ],

    phases: [
      {
        title: "Discovery",

        description:
          "Analysed real estate workflows and translated business operations into product flows.",
      },

      {
        title: "Platform development",

        description:
          "Built dashboards, authentication, API integration and property management modules.",
      },

      {
        title: "Optimization",

        description:
          "Improved reusable components, state handling and user workflows for scalability.",
      },
    ],

    outcomes: [
      {
        metric: "5",
        label: "User roles"
      }
    ],

    learnings: [
      "Organising the code around user roles kept a large app manageable as more dashboards were added.",
      "Real estate software is half maps and half payments, and both have to be solid before buyers trust it."
    ],

    n: "01",
  },
  {
    slug: "stationmag",

    tag: "Fuel station software",

    name: "StationMag",

    title: "StationMag Fuel Operations Management Platform",

    tagline:
      "Fuel station operators were managing dispensing logs, pricing changes, and inventory in spreadsheets across multiple sites. Replaced it with a real-time typed dashboard across 13 operational modules (pumps, dispensing, pricing, transactions, inventory, and audit reports) with role-based access for station managers, supervisors, and admins.",

    summary: "Software for fuel companies to run all their stations from one place: pump sales, fuel prices, stock, reports and who can see what.",

    problem: "Station operators were tracking pump sales, price changes and stock in spreadsheets at each site. The numbers often didn't match between stations, and reports were slow to put together.",

    role: "Frontend engineer",

    team: "Internal Product",

    client: "Internal Product",

    kind: "Fuel Operations SaaS",

    year: "2026",

    timeline: "March 2026 - May 2026",

    status: "In development",

    image: projectStationMag,

    imageAlt: "StationMag fuel operations dashboard",

    gallery: [
      {
        image: projectStationMagAllStation,
        alt: "StationMag centralized management, all station, monitoring, analytics and role-based operations interface",
      },
      {
        image: projectStationMagOverview,
        alt: "StationMag fuel operations overview dashboard presented inside the product website",
      },
      {
        image: projectStationMag2,
        alt: "StationMag centralized management, monitoring, analytics and role-based operations interface",
      },
      {
        image: projectStationMag3,
        alt: "StationMag fuel operations dashboard presented inside the product website",
      },
    ],

    stack: [
      "Next.js 16",

      "React 19",

      "TypeScript",

      "Tailwind CSS",

      "TanStack React Query",

      "Axios",

      "Recharts",

      "Framer Motion",

      "Lucide React",

      "REST API",
    ],

    techStack: [
      "Next.js 16",

      "React 19",

      "TypeScript",

      "TanStack Query",

      "Axios",

      "Tailwind CSS",

      "Recharts",

      "REST API",

      "External API Integration",
    ],

    impact: [
      "Built the frontend for 13 operational modules, from pump sales to reports, with data exports",
      "Set up role-based access so each user only sees the stations and data meant for them",
      "Replaced manual logs with one dashboard covering every station"
    ],

    overview: [
      "StationMag is a web-based fuel station operations platform built to help operators manage stations, pumps, transactions, pricing, reports and team access from a single interface.",

      "The platform provides operational dashboards for monitoring revenue, fuel dispensing activity, payment status, station performance and administrative workflows.",

      "My contribution focused on frontend architecture, authenticated dashboard development, API integration, reporting workflows, role-aware navigation and reusable operational components.",
    ],

    challenge: [
      "Fuel station operators needed better visibility into daily activities across multiple stations, pumps and transaction records.",

      "Operational teams required different levels of access depending on their responsibilities, creating the need for structured permission management.",

      "Generating reports manually created delays and reduced visibility into important business decisions.",

      "Fuel pricing changes required approval workflows, tracking and synchronization across operational systems.",
    ],

    solution:
      "Built a modular operations dashboard that connects fuel station workflows including station management, pump monitoring, transactions, pricing, reporting and user permissions through a structured frontend architecture.",

    approach: [
      {
        title: "Dashboard-first architecture",

        body: "Designed the application around operational workflows with dedicated dashboards, tables, filters, analytics cards and reporting views.",
      },

      {
        title: "Typed API communication",

        body: "Created reusable API services and React Query workflows for reliable communication with the external backend.",
      },

      {
        title: "Role-based operations",

        body: "Implemented permission-aware navigation and protected workflows for administrators, station managers and operational users.",
      },

      {
        title: "Data-driven reporting",

        body: "Built filtering and export experiences that allow operators to analyse transactions by station, pump, payment method, fuel type and status.",
      },
    ],

    features: [
      "Station management",

      "Pump management",

      "Transaction monitoring",

      "Fuel pricing workflows",

      "Price approval system",

      "Operational analytics dashboard",

      "User and role management",

      "Permission controls",

      "Reports and exports",

      "Audit activity tracking",
    ],

    responsibilities: [
      "Frontend architecture",
      "Dashboards and reporting screens",
      "API integration with React Query",
      "Login and role-based access",
      "Shared UI components"
    ],

    highlights: [
      {
        title: "Station dashboard",
        body: "Revenue, fuel sold, transactions and payment breakdowns for each station on one screen."
      },
      {
        title: "Reports and exports",
        body: "Transactions can be filtered and exported, so managers don't rebuild reports by hand."
      },
      {
        title: "Role-based access",
        body: "Navigation and actions change with the user's role. An operator never sees admin controls."
      },
      {
        title: "Shared components",
        body: "Tables, filters, cards and dialogs built once and reused, so new modules go in quickly."
      }
    ],

    phases: [
      {
        title: "Architecture setup",

        description:
          "Established the application structure, API layer, authentication flow and dashboard foundation.",
      },

      {
        title: "Operations modules",

        description:
          "Implemented station management, pump workflows, transactions, pricing and reporting features.",
      },

      {
        title: "Optimization",

        description:
          "Improved reusable components, data fetching patterns and user workflow consistency.",
      },
    ],

    outcomes: [
      {
        metric: "13",
        label: "Operational modules"
      }
    ],

    learnings: [
      "A dashboard is only useful if it helps someone decide faster. Showing more numbers doesn't do that on its own.",
      "Permissions have to be planned with the app's structure from the start. Adding them later means reworking every screen."
    ],

    n: "02",
  },

  {
    slug: "gtextfarm",

    tag: "Agritech prototype",

    name: "GTextFarm Cooperative",

    title: "GTextFarm Cooperative Poultry Operations Platform",

    tagline:
      "Farm investors had no visibility into operations, relying solely on phone calls and PDFs. Built an interactive monitoring platform with live poultry cycle tracking, farm analytics, and investor-facing dashboards that made the operation legible without a site visit.",

    summary: "A clickable prototype showing how poultry farm investors could follow their farm's performance online instead of waiting for calls and PDFs.",

    problem: "Farm investors had no direct view of operations. Updates came by phone call or PDF, so simple questions took a long time to answer.",

    role: "Full-stack engineer",

    team: "Internal Product",

    client: "Internal Product",

    kind: "AgriTech Product Prototype",

    year: "2026",

    timeline: "June 2026",

    status: "Prototype",

    image: projectGTextFarm,

    imageAlt: "GTextFarm poultry monitoring platform interface",

    stack: [
      "React 19",

      "TypeScript",

      "TanStack Start",

      "TanStack Router",

      "TanStack Query",

      "Vite",

      "Nitro",

      "Tailwind CSS",

      "Framer Motion",

      "Lucide React",

      "Zod",
    ],

    techStack: [
      "React 19",

      "TypeScript",

      "TanStack Start",

      "TanStack Router",

      "TanStack Query",

      "Tailwind CSS",

      "Framer Motion",

      "Vite",

      "Nitro",
    ],

    impact: [
      "Built the prototype end to end: data, API and interactive frontend",
      "Designed an investor dashboard showing flock cycles and farm health without a site visit"
    ],

    overview: [
      "GTextFarm Cooperative is an interactive product experience designed to communicate how poultry operators and stakeholders could monitor farm activities, flock performance and operational insights through one platform.",

      "The prototype presents concepts including barn monitoring, environmental indicators, camera visibility, flock analytics, operational timelines and investor reporting.",

      "My contribution focused on frontend architecture, responsive UI development, dashboard simulations, motion design, component systems and SSR application structure.",
    ],

    challenge: [
      "Agricultural technology products can be difficult to explain because they combine physical operations, sensors, analytics and stakeholder reporting.",

      "Farm operators require practical operational visibility while investors need confidence and transparency without requesting manual updates.",

      "The challenge was transforming a complex farm-management concept into an understandable digital product experience.",
    ],

    solution:
      "Created an interactive product prototype that communicates a future poultry management ecosystem through dashboards, analytics visualization, camera monitoring concepts and responsive experiences.",

    approach: [
      {
        title: "Product storytelling",

        body: "Structured the interface as a guided journey explaining the problem, platform capabilities, monitoring experience and stakeholder value.",
      },

      {
        title: "Dashboard simulation",

        body: "Created interactive dashboard previews showing flock metrics, environmental indicators, performance trends and operational activity.",
      },

      {
        title: "Motion-driven experience",

        body: "Used animation and interaction patterns to communicate changing operational states while maintaining usability.",
      },

      {
        title: "Responsive product design",

        body: "Designed desktop and mobile experiences showing how farm operators could access information from different devices.",
      },
    ],

    features: [
      "Farm monitoring dashboard",

      "Barn performance visualization",

      "Camera monitoring concept",

      "Flock analytics interface",

      "Mobile operations preview",

      "Operational activity timeline",

      "Investor transparency experience",

      "Interactive FAQ system",
    ],

    responsibilities: [
      "Frontend architecture",
      "Dashboard prototype",
      "Responsive layout",
      "Animations",
      "SEO and error handling"
    ],

    highlights: [
      {
        title: "Investor dashboard",
        body: "Shows each flock cycle, farm health and expected returns the way a live system would, using simulated data."
      },
      {
        title: "Explaining the product",
        body: "Turned a complicated farming investment idea into pages a first-time investor can follow."
      },
      {
        title: "Purposeful animation",
        body: "Counters and transitions that show how the numbers change over a cycle."
      }
    ],

    phases: [
      {
        title: "Product concept",

        description:
          "Translated the poultry operations idea into user journeys and interface sections.",
      },

      {
        title: "Experience development",

        description:
          "Built responsive sections, dashboards, animations and interactive components.",
      },

      {
        title: "Presentation optimization",

        description:
          "Improved performance, accessibility and product storytelling quality.",
      },
    ],

    outcomes: [],

    learnings: [
      "A prototype should make it obvious which data is simulated, so nobody mistakes it for the real system.",
      "Animation helps when it shows something changing. Anywhere else it gets in the way."
    ],

    n: "03",
  },
  {
    slug: "estateos",

    tag: "Security SaaS",

    name: "EstateOS",

    title: "EstateOS Security & Operations Platform",

    tagline:
      "Gated estates were managing visitor access with paper registers and phone calls to residents. Built a multi-tenant access control platform where residents pre-approve visitors, guards scan QR codes at the gate, and managers review real-time audit logs across resident, guard, manager, and admin roles.",

    summary:
      "A security and estate management platform that digitizes visitor access, incident reporting, resident operations, emergency response and estate administration.",

    problem:
      "Gated estates were managing visitor access with paper registers and phone calls to residents, leading to security gaps and lack of traceability.",

    role: "Full Stack Software Engineer",

    team: "Internal Product",

    client: "Internal Product",

    kind: "Estate Security SaaS",

    year: "2026",

    timeline: "April 2026 - June 2026",

    status: "MVP / In Development",

    image: projectEstateOS,

    imageAlt: "EstateOS security management dashboard",

    stack: [
      "Next.js 16",

      "React 19",

      "TypeScript",

      "Tailwind CSS",

      "Express.js",

      "Node.js",

      "MongoDB",

      "Mongoose",

      "JWT Authentication",

      "QR Code",

      "Recharts",
    ],

    techStack: [
      "Next.js 16",

      "React 19",

      "TypeScript",

      "Express 5",

      "MongoDB",

      "Mongoose",

      "JWT",

      "bcrypt",

      "QR Code",

      "jsQR",

      "Recharts",

      "REST API",
    ],

    impact: [
      "Replaced paper visitor registers with QR-verified digital access across all entry points",

      "Built multi-tenant architecture supporting multiple estates with fully isolated data per tenant",

      "Real-time audit log of every entry and exit visible to managers and administrators",
    ],

    overview: [
      "EstateOS is a smart estate operations platform designed to improve security management by connecting residents, security guards, estate managers and platform administrators through a unified system.",

      "The platform replaces manual visitor registers with digital visitor passes, QR verification, security events, incident tracking, notifications and operational dashboards.",

      "My contribution covered both frontend and backend implementation including authentication, database modelling, API development, dashboard interfaces, QR workflows, authorization logic and deployment preparation.",
    ],

    challenge: [
      "Traditional estate security systems rely heavily on paper records and manual confirmation, making visitor verification slow and unreliable.",

      "Different users required different experiences: residents needed self-service tools, guards needed fast access validation, managers needed operational control, and platform administrators needed tenant oversight.",

      "The platform needed strict separation between multiple estates while maintaining centralized management capabilities.",

      "Security actions required proper traceability through events, logs and operational history.",
    ],

    solution:
      "Developed a full-stack estate management platform with tenant-aware architecture, QR visitor access, role-based dashboards, incident management, emergency workflows and audit tracking.",

    approach: [
      {
        title: "Multi-tenant architecture",

        body: "Designed the system around estate-level data separation, allowing multiple estates to operate independently within one platform.",
      },

      {
        title: "Server-controlled security decisions",

        body: "Implemented visitor validation on the backend instead of relying only on the QR scanning interface, ensuring access rules remained consistent.",
      },

      {
        title: "Role-based experiences",

        body: "Created dedicated workflows for residents, security guards, estate managers and platform administrators.",
      },

      {
        title: "Operational visibility",

        body: "Built dashboards and reporting views for incidents, visitors, payments, notifications and security activities.",
      },
    ],

    features: [
      "Resident dashboard",

      "Security guard scanning interface",

      "QR visitor pass generation",

      "Visitor entry and exit tracking",

      "Estate manager dashboard",

      "Incident management",

      "Emergency alerts",

      "Payment tracking",

      "KYC verification workflows",

      "Blacklist management",

      "Audit logging",

      "Multi-estate administration",
    ],

    responsibilities: [
      "Frontend development",

      "Backend API development",

      "Database modelling",

      "Authentication system",

      "Authorization middleware",

      "QR access workflow",

      "Dashboard implementation",

      "Security event tracking",

      "Deployment configuration",
    ],

    highlights: [
      {
        title: "QR visitor access workflow",

        body: "Built a complete visitor access process where residents generate passes, guards scan QR codes and the backend validates access conditions before approval.",
      },

      {
        title: "Multi-tenant security design",

        body: "Implemented estate-level data boundaries to prevent information leakage between different residential communities.",
      },

      {
        title: "Role and permission system",

        body: "Created different operational experiences for residents, guards, managers and platform administrators.",
      },

      {
        title: "Audit and event tracking",

        body: "Implemented security events and activity records to improve operational accountability and traceability.",
      },
    ],

    phases: [
      {
        title: "System architecture",

        description:
          "Designed the full-stack structure, authentication model, database entities and API foundation.",
      },

      {
        title: "Core security workflows",

        description:
          "Implemented visitor passes, QR scanning, access validation, incidents and emergency workflows.",
      },

      {
        title: "Operational dashboards",

        description:
          "Built role-specific interfaces for residents, guards, managers and administrators.",
      },
    ],

    outcomes: [
      {
        metric: "4",
        label: "Primary user groups supported",
      },

      {
        metric: "Multi",
        label: "Estate tenant architecture",
      },

      {
        metric: "QR",
        label: "Digital visitor verification workflow",
      },

      {
        metric: "Full-stack",
        label: "Frontend and backend implementation",
      },
    ],

    learnings: [
      "Security applications require business rules to live beyond the user interface; access decisions must be validated server-side.",

      "Multi-tenant systems need strong data boundaries from the beginning of architecture design.",

      "Operational products become more valuable when every important action is traceable and auditable.",
    ],

    n: "04",
  },

  {
    slug: "monte-do-alecrim",

    tag: "Land sales web app",

    name: "Monte do Alecrim",

    title: "Monte do Alecrim Land Sales Web App",

    tagline:
      "Live sales site for a land company in the Algarve, Portugal. Buyers abroad pick a plot from drone footage, check prices and drive times, and send an enquiry straight to the sales team. I built it end to end in four days.",

    summary: "A live sales site for 23 building plots in the Algarve, Portugal. Buyers pick a plot from drone footage, check where it is and what it costs, and send an enquiry to the sales team.",

    problem: "Most buyers live abroad and can't walk the plots. Before booking a visit they want to see the exact plot, its price, how far it is from the airport and how to check the paperwork, all on their phone.",

    role: "Full-stack engineer and designer",

    team: "Luxan Studios",

    client: "Monte do Alecrim",

    kind: "PropTech · Sales Web App",

    year: "2026",

    timeline: "November 2026",

    status: "Live",

    image: projectMonteHero,

    imageAlt: "Monte do Alecrim home page: Build your place in the Algarve sun",

    liveUrl: "https://montedoalecrim.vercel.app/",

    gallery: [
      {
        image: projectMontePlots,
        alt: "Interactive plot map with an aerial view of plots coloured by status and a detail card for plot 06",
      },
      {
        image: projectMonteLocation,
        alt: "MapLibre map of Europe and the Algarve with the three sites and drive times",
      },
      {
        image: projectMontePayment,
        alt: "Payment calculator with plot, deposit and term choices",
      },
      {
        image: projectMonteVerify,
        alt: "Verification section listing land registry, tax record, planning status and independent lawyer",
      },
      {
        image: projectMonteDayHere,
        alt: "Full-screen time-of-day section showing the land at dawn",
      },
    ],

    stack: [
      "Next.js 16",

      "React 19",

      "TypeScript",

      "Tailwind CSS 4",

      "MapLibre GL",

      "OpenStreetMap",

      "Framer Motion",

      "Resend",

      "Vercel",
    ],

    techStack: [
      "Next.js 16 (App Router, Turbopack)",

      "React 19",

      "TypeScript",

      "Tailwind CSS 4",

      "MapLibre GL",

      "OpenFreeMap / OpenStreetMap / OSRM",

      "Framer Motion",

      "Resend email API",

      "sharp (image pipeline)",

      "Vercel",
    ],

    impact: [
      "Built an interactive plot map on drone photos of the land: tap any of the 23 plots to see its size, price and availability",
      "Built the location map on free OpenStreetMap data, so the client pays nothing for maps",
      "Built the enquiry form so leads go straight to the sales inbox and none get silently lost"
    ],

    overview: [
      "Monte do Alecrim sells building plots across three sites in the Algarve, Portugal: a serviced community, an established village and bare land on the Atlantic coast. Buyers are mostly in the UK and Northern Europe.",

      "Each section of the app answers one buyer question in the order they ask it: where the land is, what can be built, which plot, what it costs, how to check the papers and how buying works in Portugal.",

      "I owned it end to end: architecture, content model, the plot and location maps, the calculator, the enquiry pipeline, motion, SEO and the demo tooling. The core app went from empty repo to working build in four days.",
    ],

    challenge: [
      "Show each plot's exact boundary, size and status on real aerial imagery, interactively, on a phone.",

      "Location sells land, but map SDKs with paid keys and heavy bundles would slow the first screen and add a running cost.",

      "Every enquiry is a potential six-figure sale, so the form must never fail silently and must keep bots out.",

      "Plot data, prices and copy change often, and must change without touching components.",

      "Launch content needed clean, repeatable recordings of the live product, not mock-ups.",
    ],

    solution:
      "I built the site in Next.js so buyers can do their research from a phone. Each plot is outlined on drone photos of the land, with its size, price and availability one tap away. A map shows the drive to the airport, hospitals and beaches, built on free OpenStreetMap data so there's no map bill. Enquiries go straight to the sales inbox, and plots and prices sit in simple data files the team can update without touching the page code.",

    approach: [
      {
        title: "Interactive plot map",

        body: "Built on drone photos of each site. Buyers tap a plot to see its size, price and availability.",
      },

      {
        title: "Location map with no running cost",

        body: "Used MapLibre with free OpenStreetMap tiles instead of Google Maps, so the client has no map bill. The map only loads when the visitor scrolls to it, which keeps the first screen fast.",
      },

      {
        title: "Drive times calculated in advance",

        body: "Routes to Faro airport, hospitals and beaches are calculated once and stored with the site data. The page doesn't rely on an outside service, and the numbers always match what sales tells buyers.",
      },

      {
        title: "Reliable enquiry form",

        body: "Enquiries are checked on the server, filtered for spam and emailed to the sales inbox with the buyer as reply-to. If sending fails, the buyer is shown WhatsApp and email instead.",
      },

      {
        title: "Easy content updates",

        body: "Plots, prices and FAQs live in data files, separate from the page code. Marking a plot as sold is a one-line change.",
      },
    ],

    features: [
      "Interactive plot map on drone photos",

      "Plan and sketch plot views",

      "Availability, size and sea-view filters",

      "Live location map with road routes and drive times",

      "Flight paths from six European cities",

      "Payment calculator",

      "Visit, video-walk and document request forms",

      "Scroll-linked time-of-day sequence",

      "Skippable intro title sequence with a 3D CSS emblem",

      "Scripted demo mode for recordings",

      "Sitemap, robots and Open Graph images",
    ],

    responsibilities: [
      "Designed and built the whole web app, from design to launch",
      "Set up how plots, prices and FAQs are stored, so the team can update them without touching code",
      "Interactive plot map and location map",
      "Payment calculator",
      "Enquiry form that emails the sales team",
      "Animations and the intro sequence",
      "Image optimisation, page speed and SEO",
    ],

    highlights: [
      {
        title: "Interactive plot map",
        body: "Drone photos of each site with every plot outlined and coloured by status. Tap a plot to see its size, price and whether it's still available, or switch to the plan view."
      },
      {
        title: "Location map",
        body: "Starts with flight times from cities like London and Paris, then zooms to the chosen site. It shows the road route to Faro airport and drive times to nearby towns, the hospital, the beach and an international school."
      },
      {
        title: "Payment calculator",
        body: "Buyers choose a plot, deposit and term and see the monthly cost straight away."
      },
      {
        title: "Enquiry form",
        body: "Visit and document requests are checked, filtered for spam and emailed to sales, with the buyer as reply-to so sales can answer in one click."
      }
    ],

    phases: [
      {
        title: "Content model and layout",

        description:
          "Typed content for sites, plots and copy, and the section order that follows a buyer's questions.",
      },

      {
        title: "Maps and plots",

        description:
          "The interactive plot map, plot outlines per view and the MapLibre location map.",
      },

      {
        title: "Enquiries and launch",

        description:
          "The enquiry API, SEO, Open Graph images, the demo mode and deployment to Vercel.",
      },

      {
        title: "Next: AI chat and automation",

        description:
          "An AI assistant that answers buyer questions on the site, and automations for instant replies and follow-up.",
      },
    ],

    outcomes: [
      {
        metric: "4 days",
        label: "From first line of code to a working app",
      },

      {
        metric: "23",
        label: "Plots mapped across 3 sites",
      },

      {
        metric: "0",
        label: "Paid map services: built on free, open map data",
      },

      {
        metric: "100",
        label: "Google Lighthouse score for SEO and best practices",
      },
    ],

    learnings: [
      "Next time I'd draw the plot outlines from survey coordinates instead of tracing them by hand. They'd be more accurate and quicker to update.",
      "Enquiries should go into a database or CRM as well as the inbox. The planned automation needs that data, and it's cheaper to add on day one."
    ],

    n: "05",
  },
];

// Display order. Projects not listed here (e.g. "estateos") are hidden from the
// site, sitemap and project pages, but their data is kept.
const projectOrder = ["stationmag", "monte-do-alecrim", "sytemap", "gtextfarm"];

export const projects: Project[] = projectOrder.map((slug, index) => {
  const project = allProjects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project slug in projectOrder: ${slug}`);
  return { ...project, n: String(index + 1).padStart(2, "0") };
});
