// Single source of truth for all portfolio content.
// Derived from Tada Chaipanya's résumé.

export const profile = {
  name: "Tada Chaipanya",
  firstName: "Tada",
  role: "Senior Software Engineer",
  tagline: "React / Next.js · Go · AWS",
  punch:
    "I build fast, secure web products end-to-end — from polished Next.js front ends to real-time Go services and hardened AWS infrastructure.",
  location: "Nonthaburi, Thailand",
  email: "fendersdtua@hotmail.com",
  phone: "096-321-9494",
  website: "https://tadachaipanya.com",
  available: true,
  availableText: "Open to new opportunities",
  yearsExperience: "5+",
  summary:
    "Software Engineer with 5+ years of experience building web applications with React and Next.js. Experienced in backend development with Go and cloud infrastructure on AWS (CloudFront, ECR, Lightsail). I care about performance, security, and shipping systems that scale.",
} as const;

export const socials = [
  { label: "Email", href: "mailto:fendersdtua@hotmail.com", icon: "mail" },
  { label: "GitHub", href: "https://github.com/Megabite1997", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/tada-chaipanya-47b849214/",
    icon: "linkedin",
  },
] as const;

export const stats = [
  { value: "5+", label: "Years building for production" },
  { value: "6", label: "Companies shipped for" },
  { value: "Global", label: "Scale — multi-hotel, multi-region" },
] as const;

export type SkillGroup = {
  title: string;
  accent: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    accent: "var(--accent)",
    skills: [
      "React.js",
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "Micro-frontends",
    ],
  },
  {
    title: "Backend",
    accent: "var(--accent-2)",
    skills: [
      "Go (Golang)",
      "Node.js",
      "NestJS",
      "Express.js",
      "KoaJS",
      "WebSockets",
      "REST APIs",
    ],
  },
  {
    title: "Cloud & Infra",
    accent: "var(--accent-3)",
    skills: [
      "AWS CloudFront",
      "AWS WAF",
      "ECR",
      "Lightsail",
      "Lambda",
      "DynamoDB",
      "Secrets Manager",
    ],
  },
  {
    title: "Data & DevOps",
    accent: "var(--accent)",
    skills: ["MongoDB", "PostgreSQL", "Docker", "CI/CD", "Dev / UAT / Prod"],
  },
];

export type Experience = {
  company: string;
  context?: string;
  role: string;
  period: string;
  current?: boolean;
  problem: string;
  built: string[];
  impact: string;
  stack: string[];
  featured?: boolean;
};

export const experiences: Experience[] = [
  {
    company: "Claris",
    context: "contract",
    role: "Senior Software Engineer",
    period: "Nov 2026 – Present",
    current: true,
    featured: true,
    problem:
      "Organizations running many projects need one place to connect strategy to execution — and a consistent way to approve, classify, and follow that work.",
    built: [
      "Developing Worke, a multi-tenant strategy execution platform, using React, TypeScript, GraphQL, Prisma, and PostgreSQL.",
      "Designed and built a Stage-Gate project approval workflow across front end and API, covering benefits, costs, KPIs, risks, and role-based approvals.",
      "Built Dimension Management, letting admins classify portfolios and projects with unlimited-level hierarchies and filters.",
      "Wrote database migrations and GraphQL integration tests for the new features.",
      "Prototyped new navigation and portfolio dashboards, refining them with direct feedback from the CEO.",
    ],
    impact:
      "Brings gated project approvals and flexible portfolio classification into one multi-tenant platform.",
    stack: ["React", "TypeScript", "GraphQL", "Prisma", "PostgreSQL"],
  },
  {
    company: "Synergy Global Network",
    context: "for MBK Group · contract",
    role: "Senior Full-Stack Developer",
    period: "Apr 2026 – Sep 2026",
    featured: true,
    problem:
      "MBK Group's internal Legal Management platform was locked into the Mendix low-code platform — hard to extend, costly to license, and limited in performance.",
    built: [
      "Migrated the Legal Management (LM) app from Mendix to a custom Next.js + Golang solution.",
      "Owned both the front-end rebuild and the Go backend services.",
      "Redesigned and improved the UI/UX in the absence of a dedicated designer, enhancing usability and visual consistency across the application.",
      "Acted as a Business Analyst — analyzing user workflows and creating wireframes to bridge the gap between outdated documentation and the actual production UI.",
      "Mentored an intern developer — assigning tasks, giving guidance, and onboarding them to the LM project.",
    ],
    impact:
      "Replaced a vendor-locked low-code system with a fully owned, performant stack — and grew the team's capacity through mentoring.",
    stack: ["Next.js", "Golang", "TypeScript"],
  },
  {
    company: "3i Infotech",
    context: "onsite at Minor Hotels · contract",
    role: "Full-Stack Developer",
    period: "May 2025 – Mar 2026",
    featured: true,
    problem:
      "Minor Hotels needed a Smart FrontDesk that works in real time and scales securely across many hotels worldwide — without exposing backend services to the public internet.",
    built: [
      "Developed the Next.js 15 web app (TypeScript + Tailwind CSS) powering Smart FrontDesk.",
      "Built real-time WebSocket services in Go with token-based authentication.",
      "Architected the system to scale across hotels globally with dynamic hotel & station configuration.",
      "Dockerized services and deployed via AWS ECR + Lightsail across Dev / UAT / Prod.",
      "Designed a security architecture with CloudFront + WAF and IP allowlists, using CloudFront as a secure reverse proxy to protect backend services.",
    ],
    impact:
      "A globally-scalable, real-time front-desk platform with a hardened security perimeter — running across three environments for a global hotel brand.",
    stack: ["Next.js 15", "Go", "AWS", "CloudFront", "WAF", "Docker"],
  },
  {
    company: "Muang Thai Life Assurance",
    role: "Frontend Developer",
    period: "Jun 2023 – Apr 2025",
    featured: true,
    problem:
      "A large insurer needed an internal health-claims management tool that multiple teams could develop and deploy independently.",
    built: [
      "Developed an internal insurance management app focused on health claims.",
      "Built the UI in ReactJS and Tailwind CSS.",
      "Implemented a micro-frontend architecture so teams could ship independently.",
    ],
    impact:
      "An internal claims platform built for team scalability through micro-frontends, at one of Thailand's largest life insurers.",
    stack: ["ReactJS", "Tailwind CSS", "Micro-frontends"],
  },
  {
    company: "24 FIX",
    role: "Full-Stack Developer",
    period: "Oct 2022 – Feb 2023",
    problem:
      "The business needed an internal admin to manage delivery packages and reliably track them through their lifecycle.",
    built: [
      "Implemented the internal admin system for package management using React, Node.js, and MongoDB.",
      "Built RESTful APIs using Node.js following modular architecture patterns (controllers, services, repositories), consistent with NestJS conventions.",
      "Designed and implemented data-storage systems for package tracking.",
    ],
    impact: "An end-to-end internal tool for package management and tracking.",
    stack: ["React", "Node.js", "NestJS", "MongoDB"],
  },
  {
    company: "4-ti",
    context: "startup",
    role: "Full-Stack Developer",
    period: "Oct 2021 – Sep 2022",
    problem:
      "The rikai.ch health platform needed new features and ongoing maintenance to handle sensitive medical data.",
    built: [
      "Maintained and extended the rikai.ch platform with React (TypeScript), KoaJS, and MongoDB.",
      "Developed TypeScript backend services with KoaJS using structured routing, middleware, and module separation — patterns directly applicable to NestJS.",
      "Implemented features for managing customer blood-test results and displaying doctor / clinic details.",
    ],
    impact:
      "Shipped medical-data features on a live health platform as a startup full-stack developer.",
    stack: ["React", "TypeScript", "KoaJS", "NestJS", "MongoDB"],
  },
];

export const education = {
  degree: "Bachelor of Science",
  school: "Sirindhorn International Institute of Technology",
  campus: "Rangsit Campus (SIIT-RS)",
  period: "2017 – 2021",
};

export const languages = [
  { name: "Thai", level: "Native" },
  { name: "English", level: "Professional" },
];

// Nodes for the interactive AWS architecture diagram (Minor Hotels Smart FrontDesk).
export type ArchNode = {
  id: string;
  label: string;
  sub: string;
  detail: string;
  group: "edge" | "security" | "compute" | "data";
};

export const archNodes: ArchNode[] = [
  {
    id: "client",
    label: "Front Desk Clients",
    sub: "Next.js 15 · stations worldwide",
    detail:
      "Browser clients running the Next.js 15 Smart FrontDesk app at hotel stations across the globe. Each station boots with dynamic hotel & station configuration.",
    group: "edge",
  },
  {
    id: "cloudfront",
    label: "CloudFront",
    sub: "CDN + secure reverse proxy",
    detail:
      "Amazon CloudFront fronts everything — serving assets fast at the edge and acting as a secure reverse proxy so backend services are never exposed directly to the public internet.",
    group: "edge",
  },
  {
    id: "waf",
    label: "AWS WAF + IP Allowlist",
    sub: "Perimeter security",
    detail:
      "AWS WAF with IP allowlists blocks unauthorized access at the edge. Only approved networks reach the application, dramatically shrinking the attack surface.",
    group: "security",
  },
  {
    id: "ws",
    label: "Go WebSocket Service",
    sub: "Real-time · token auth",
    detail:
      "Real-time WebSocket services written in Go with token-based authentication push live front-desk updates to every station instantly.",
    group: "compute",
  },
  {
    id: "ecr",
    label: "ECR + Lightsail",
    sub: "Dockerized · Dev / UAT / Prod",
    detail:
      "Services are Dockerized, pushed to AWS ECR, and deployed on Lightsail across three isolated environments — Dev, UAT, and Production.",
    group: "compute",
  },
  {
    id: "secrets",
    label: "Secrets Manager",
    sub: "Config & credentials",
    detail:
      "AWS Secrets Manager and dynamic configuration drive per-hotel and per-station behavior without redeploys, keeping credentials out of code.",
    group: "data",
  },
];
