import type { LucideIcon } from "lucide-react";
import {
  Blocks,
  BrainCircuit,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Network,
  ShieldCheck,
  Sparkles,
  TestTube2,
  Users,
  Workflow,
} from "lucide-react";

export type Experience = {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
};

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: string[];
  accent: string;
};

export type ArchitectureDiagram = {
  title: string;
  icon: LucideIcon;
  description: string;
  nodes: string[];
  flows: string[];
};

export type Project = {
  title: string;
  category: string;
  challenge: string;
  solution: string;
  architecture: string;
  impact: string;
  techStack: string[];
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const metrics = [
  "7+ Years Experience",
  "Enterprise Products",
  "Micro Frontend Specialist",
  "Senior Engineer",
] as const;

export const journey = [
  {
    year: "2018",
    title: "Foundation in enterprise software",
    body: "Built strong engineering fundamentals across application programming, delivery discipline, and production support.",
  },
  {
    year: "2021",
    title: "Backend and platform depth",
    body: "Expanded into Node.js services, API design, and data-driven product workflows.",
  },
  {
    year: "2021-2025",
    title: "Frontend systems at scale",
    body: "Delivered complex React applications with state management, performance focus, and cross-team collaboration.",
  },
  {
    year: "2025+",
    title: "Senior engineering leadership",
    body: "Designing modern frontend systems for enterprise teams at HARMAN with architecture, mentorship, and execution ownership.",
  },
] as const;

export const experiences: Experience[] = [
  {
    company: "HARMAN",
    role: "Senior Software Engineer",
    period: "Feb 2025 - Present",
    summary:
      "Engineering enterprise-grade frontend systems with a focus on modular architecture, maintainability, and polished user experiences.",
    highlights: [
      "Leading React and Next.js implementation patterns for scalable feature teams.",
      "Shaping frontend architecture decisions across performance, accessibility, and reliability.",
      "Partnering with product and platform stakeholders to turn complex requirements into durable UI systems.",
    ],
  },
  {
    company: "TELUS International",
    role: "Application Developer",
    period: "Oct 2021 - Feb 2025",
    summary:
      "Built large-scale React applications and contributed to enterprise delivery across frontend, integrations, and product workflows.",
    highlights: [
      "Delivered complex React and TypeScript interfaces for business-critical applications.",
      "Improved frontend quality through reusable components, state patterns, and testing discipline.",
      "Collaborated across distributed teams to ship reliable production experiences.",
    ],
  },
  {
    company: "IMTAC",
    role: "Node.js Developer",
    period: "Jan 2021 - Oct 2021",
    summary:
      "Developed backend services and application integrations using Node.js, APIs, and database-backed workflows.",
    highlights: [
      "Implemented service logic for data-heavy application flows.",
      "Built and integrated REST APIs across frontend and backend boundaries.",
      "Strengthened full-stack delivery through debugging, optimization, and deployment support.",
    ],
  },
  {
    company: "Sanmina",
    role: "Programmer Analyst",
    period: "Jul 2018 - Jan 2021",
    summary:
      "Started the engineering journey building internal applications, automations, and analytical workflows for enterprise operations.",
    highlights: [
      "Built production application features for operational users.",
      "Translated business processes into maintainable software workflows.",
      "Developed a strong base in requirements analysis, issue resolution, and stakeholder communication.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    icon: Code2,
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "TailwindCSS"],
    accent: "from-cyan-300 to-blue-500",
  },
  {
    title: "Backend",
    icon: GitBranch,
    skills: ["Node.js", "REST APIs", "Auth flows", "Integration design"],
    accent: "from-emerald-300 to-teal-500",
  },
  {
    title: "Cloud",
    icon: Cloud,
    skills: ["AWS", "GCP", "CI/CD", "Observability"],
    accent: "from-sky-300 to-indigo-500",
  },
  {
    title: "Database",
    icon: Database,
    skills: ["PostgreSQL", "Schema design", "Query tuning", "Data modeling"],
    accent: "from-amber-200 to-orange-500",
  },
  {
    title: "Testing",
    icon: TestTube2,
    skills: ["Unit testing", "Integration testing", "Accessibility", "Quality gates"],
    accent: "from-rose-300 to-fuchsia-500",
  },
  {
    title: "Architecture",
    icon: Blocks,
    skills: ["Micro Frontends", "Design systems", "Scalable UI", "Performance"],
    accent: "from-violet-300 to-cyan-500",
  },
];

export const architectureDiagrams: ArchitectureDiagram[] = [
  {
    title: "Micro Frontends",
    icon: Network,
    description:
      "Independent product slices composed into a consistent shell with shared contracts, observability, and design primitives.",
    nodes: ["App Shell", "Remote Modules", "Shared UI", "Auth", "Telemetry"],
    flows: ["Federation", "Typed contracts", "Runtime composition"],
  },
  {
    title: "Frontend System Design",
    icon: Workflow,
    description:
      "A predictable product foundation that separates domain state, server state, UI state, and interaction orchestration.",
    nodes: ["Routes", "Server Data", "Client State", "Components", "Quality Gates"],
    flows: ["Feature ownership", "State boundaries", "Performance budgets"],
  },
  {
    title: "Scalable UI Architecture",
    icon: Layers3,
    description:
      "Design-system-led interfaces with accessible primitives, responsive layouts, and release-safe component evolution.",
    nodes: ["Tokens", "Primitives", "Patterns", "Screens", "Analytics"],
    flows: ["Composition", "A11y", "Progressive delivery"],
  },
];

export const projects: Project[] = [
  {
    title: "Enterprise Micro Frontend Platform",
    category: "Architecture",
    challenge:
      "Multiple teams needed to ship product surfaces independently without fragmenting the user experience.",
    solution:
      "Designed a modular frontend composition model with shared UI primitives, typed boundaries, and release isolation.",
    architecture:
      "App shell, remote feature modules, shared auth, telemetry events, and component contracts.",
    impact:
      "Improved team autonomy while preserving visual consistency and production reliability.",
    techStack: ["React", "TypeScript", "Micro Frontends", "Redux Toolkit", "TailwindCSS"],
  },
  {
    title: "Scalable Product Dashboard",
    category: "Product Engineering",
    challenge:
      "Users needed fast access to dense operational data without cognitive overload or sluggish rendering.",
    solution:
      "Built a responsive dashboard experience with reusable data views, optimistic interactions, and measured loading states.",
    architecture:
      "Composable widgets, server-backed data boundaries, cached UI state, and accessible controls.",
    impact:
      "Reduced friction for high-frequency workflows and created a reusable dashboard foundation.",
    techStack: ["Next.js", "React", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    title: "Design System Acceleration",
    category: "UI Systems",
    challenge:
      "Teams were duplicating interface patterns and creating inconsistent product interactions.",
    solution:
      "Created polished, accessible UI building blocks with clear component APIs and responsive behavior.",
    architecture:
      "Token-driven styling, shadcn-style primitives, form patterns, and documentation-ready variants.",
    impact:
      "Raised delivery speed, consistency, and confidence across frontend feature work.",
    techStack: ["TypeScript", "TailwindCSS", "Shadcn UI", "Framer Motion", "Lucide Icons"],
  },
];

export const achievements = [
  { title: "7+ Years Experience", icon: BriefcaseBusiness },
  { title: "Enterprise Scale Development", icon: ShieldCheck },
  { title: "MFE Expertise", icon: BrainCircuit },
  { title: "Leadership", icon: Sparkles },
  { title: "Mentorship", icon: Users },
] as const;

export const testimonials: Testimonial[] = [
  {
    quote:
      "Abhinandan brings calm engineering judgment to complex frontend problems and turns ambiguity into dependable product delivery.",
    name: "Product Engineering Lead",
    role: "Enterprise SaaS",
  },
  {
    quote:
      "His strength is balancing architecture with execution. The systems he builds are polished, resilient, and easy for teams to extend.",
    name: "Senior Engineering Manager",
    role: "Digital Platforms",
  },
  {
    quote:
      "A thoughtful senior engineer who improves the codebase, the interface, and the people around him at the same time.",
    name: "Frontend Architect",
    role: "Platform Team",
  },
];
