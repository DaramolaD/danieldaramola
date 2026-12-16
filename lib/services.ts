export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  bestFor: string;
  deliverables: string[];
  techStack: string[];
}

export const services: ServiceItem[] = [
  {
    id: "full-stack-saas",
    number: "01",
    title: "Full-Stack SaaS & MVP Development",
    subtitle: "From schema to live production",
    description:
      "I build new SaaS products from the first requirements to launch: the database, the API and the frontend.",
    bestFor: "Founders launching a new product.",
    deliverables: [
      "Relational schema design and database migrations",
      "Type-safe REST API endpoints and data contracts",
      "Polished, responsive web client with modern UX",
      "Authentication, session management, and RBAC",
      "Production deployment and environment configuration",
    ],
    techStack: ["Next.js", "FastAPI", "Node.js", "PostgreSQL", "MongoDB", "Tailwind CSS"],
  },
  {
    id: "frontend-engineering",
    number: "02",
    title: "Modern Frontend & Web Applications",
    subtitle: "React and Next.js",
    description:
      "Fast, accessible web apps in React and Next.js that work well on phones and match the design closely.",
    bestFor: "Teams that need a frontend built or rebuilt.",
    deliverables: [
      "Modular, reusable TypeScript component systems",
      "Complex state machines and data flow architectures",
      "Mobile-first responsive layouts and smooth micro-animations",
      "Core Web Vitals and Lighthouse performance optimization",
      "SEO-ready server-rendered and static page generation",
    ],
    techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Motion", "Radix UI"],
  },
  {
    id: "backend-apis",
    number: "03",
    title: "Backend Architecture & API Systems",
    subtitle: "FastAPI and Node.js",
    description:
      "APIs in Python (FastAPI) or Node.js, with clear contracts, secure payments and a well-designed database.",
    bestFor: "Products that need reliable APIs, user roles or third-party integrations.",
    deliverables: [
      "RESTful API design with interactive OpenAPI / Swagger documentation",
      "Secure authentication flows (JWT, OAuth, role-based access)",
      "Payment gateway integration (Paystack, Stripe, webhooks)",
      "Background job queues and asynchronous task processing",
      "PostgreSQL and MongoDB database optimization and indexing",
    ],
    techStack: ["Python (FastAPI)", "Node.js", "Express", "PostgreSQL", "MongoDB", "Alembic"],
  },
  {
    id: "dashboards-portals",
    number: "04",
    title: "Operations Dashboards & Portals",
    subtitle: "Internal tools and admin panels",
    description:
      "Internal tools, admin panels and multi-tenant portals for teams that use them all day, with fast filtering and clear layouts.",
    bestFor: "Logistics, real estate, HR and other businesses with complex workflows.",
    deliverables: [
      "Multi-role permissions (admin, manager, dispatcher, client)",
      "Data-dense tables with live sorting, filtering, and export",
      "Real-time status tracking and dispatch dashboards",
      "Audit logs, activity feeds, and metric visualization widgets",
      "Responsive layout optimized for both desktop monitors and tablets",
    ],
    techStack: ["Next.js", "TypeScript", "TanStack Table", "PostgreSQL", "Supabase", "Tailwind CSS"],
  },
];

export interface EngagementModel {
  title: string;
  period: string;
  description: string;
  features: string[];
}

export const engagementModels: EngagementModel[] = [
  {
    title: "Full-Time or Embedded Role",
    period: "Long-term / Ongoing",
    description:
      "I join your team and own full-stack features from idea to production.",
    features: [
      "Full-stack feature ownership (Frontend + Backend)",
      "Active participation in technical design and code reviews",
      "Direct alignment with product managers and designers",
      "Async-friendly workflow with clear documentation",
    ],
  },
  {
    title: "Fixed-Scope MVP Build",
    period: "4 - 8 Weeks",
    description:
      "A fixed-scope build that takes your product from wireframes to a live app real users can sign up to.",
    features: [
      "End-to-end technical scoping and architecture",
      "Weekly milestone releases and staging previews",
      "Integrated auth, database, payments, and core UX",
      "Production deployment and comprehensive documentation",
    ],
  },
  {
    title: "Engineering Contract & Feature Sprint",
    period: "Flexible / Milestone-based",
    description:
      "Shipping specific features, rebuilding slow dashboards, adding payments or cleaning up old code.",
    features: [
      "Focused scope on specific high-impact deliverables",
      "Rapid turnaround with minimal management overhead",
      "Clean TypeScript code and automated migrations",
      "Handoff walkthrough and technical documentation",
    ],
  },
];

export const workingProcess = [
  {
    step: "01",
    title: "Scoping & Architecture",
    description:
      "We map out the user flows, data and API before writing code, so we don't have to rebuild later.",
  },
  {
    step: "02",
    title: "Iterative Build Sprints",
    description:
      "I build in small pieces with a preview link you can try, and update you every week.",
  },
  {
    step: "03",
    title: "Hardening & Polish",
    description:
      "Testing on different screens, handling errors and edge cases, and making it fast.",
  },
  {
    step: "04",
    title: "Production Launch & Support",
    description:
      "Launch, checks after launch, and handover notes so your team can maintain it.",
  },
];

