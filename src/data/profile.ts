// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Amal Jose",
  role: "Full Stack Developer",
  stack: ["React", "TypeScript", "C# / ASP.NET Core", "Node.js", "SQL Server", "Swift"],
  location: "Ballarat, VIC · open to Melbourne, hybrid and remote",
  email: "amaljvv@gmail.com",
  phone: "+61 427 006 830",
  linkedin: "https://www.linkedin.com/in/amaljvv",
  github: "https://github.com/AmalJose-01",
  tagline:
    "I build features end to end, from data model and API to user interface and tests, and I run two production platforms of my own.",
  // About reads as a short story, not a résumé: a hook, then three beats.
  aboutHeadline: "I turn real-world problems into software people rely on every day.",
  about: [
    {
      label: "Where I come from",
      text: "Nine years building iOS healthcare apps for NDIS and EVV platforms taught me that every screen has a real person on the other end, and that it has to just work.",
    },
    {
      label: "What I build now",
      text: "Today I build React + TypeScript front ends on C# ASP.NET Core APIs for a K-12 school management platform. On my own, I designed, shipped and still run two live SaaS products, HealthVis and Rallix, from the database to payments to the deploy.",
    },
    {
      label: "How I work",
      text: "I write the spec, Claude Code drafts, and I review every change and push back when it's wrong. Then I chase the root cause and own it until it's done.",
    },
  ],
};

export const stats = [
  { value: "10+", label: "years of software engineering" },
  { value: "2", label: "live SaaS platforms built end to end" },
  { value: "65", label: "automated tests gating CI/CD pipelines" },
  { value: "9", label: "years in healthcare" },
];

export const skills = [
  {
    label: "Frontend",
    blurb: "Responsive React + TypeScript interfaces with solid forms, data fetching and state management.",
    items: ["React", "TypeScript", "JavaScript", "React Query", "React Hook Form", "Zod", "Redux Toolkit", "Tailwind CSS"],
  },
  {
    label: "Backend",
    blurb: "REST APIs in C# ASP.NET Core and Node.js / Express, with clear contracts and real-time features.",
    items: ["C#", "ASP.NET Core Web API", "Node.js", "Express", "REST API design", "Socket.IO"],
  },
  {
    label: "Data",
    blurb: "Relational models, T-SQL stored procedures and production migrations planned with a rollback.",
    items: ["SQL Server (T-SQL)", "Stored procedures", "MySQL", "MongoDB", "Relational data modelling", "Production migrations"],
  },
  {
    label: "Security",
    blurb: "Sign-in, two-factor login and role-based access control that keeps each school's or club's data separate.",
    items: ["JWT", "OAuth2 / Google sign-in", "Role-based access control", "Two-factor login", "Security headers"],
  },
  {
    label: "Delivery",
    blurb: "Automated tests gating CI/CD to dev, QA and production, plus payments and Agile delivery.",
    items: ["Git", "GitHub Actions", "Azure DevOps", "Azure Static Web Apps", "Stripe", "Agile"],
  },
  {
    label: "Mobile (iOS)",
    blurb: "Nine years of native iOS apps in Swift and SwiftUI, from requirements to App Store release.",
    items: ["Swift", "SwiftUI", "Objective-C", "UIKit", "Core Data", "Xcode"],
  },
];

export const experience = [
  {
    title: "Full Stack Developer (Developer I)",
    org: "FACTS Management (Nelnet International)",
    dates: "Mar 2026 – Present",
    context: "K-12 school management platform",
    points: [
      "Deliver features end to end across React + TypeScript, C# ASP.NET Core Web APIs and SQL Server",
      "Migrated legacy ASMX / WebForms modules to ASP.NET Core Web API + React",
      "Implemented JWT role-based access control with database-driven permissions",
      "Standardised exception handling with correlation-ID logging for faster production diagnosis",
      "Traced a dependency injection fault across several modules to its root cause, fixed it and audited related code",
      "Wrote AI workflows, endpoint templates and migration docs now used as team standards",
    ],
  },
  {
    title: "Freelance iOS & Full Stack Developer",
    org: "Self-employed",
    dates: "Dec 2023 – Mar 2026",
    points: [
      "Designed the architecture of, and run, two production platforms end to end with real users and stakeholders",
      "SwiftUI iOS apps with REST API integration and offline caching",
      "Webfluence website on Azure Static Web Apps, deployed by Azure Pipelines CI/CD",
    ],
  },
  {
    title: "Senior iOS Developer",
    org: "Evero Consulting",
    dates: "Jan 2015 – Dec 2023",
    context: "Enterprise healthcare apps for NDIS and EVV platforms",
    points: [
      "Enterprise iOS apps in Swift, SwiftUI and Objective-C, from requirements to App Store release",
      "REST APIs with OAuth2 / JWT and healthcare data-compliance requirements",
      "Azure DevOps CI/CD builds and releases; system design and performance tuning",
      "Worked in Agile feature teams with testers and product owners",
    ],
  },
  {
    title: "iOS Developer",
    org: "AppZoc Technologies",
    dates: "Apr 2013 – Jan 2015",
    points: ["Developed native iOS apps for client projects"],
  },
];

export type Project = {
  name: string;
  image: string;
  /** Leave out when there is nothing public to visit; the card then shows no link. */
  url?: string;
  tagline: string;
  description: string;
  points: string[];
  tech: string[];
};

export const projects: Project[] = [
  {
    name: "HealthVis",
    image: "/projects/healthvis.png",
    url: "https://healthvis.com.au",
    tagline: "Clinical education subscription platform",
    description:
      "A production SaaS platform I designed, built and run. Clinicians subscribe individually or as teams with seat limits.",
    points: [
      "Stripe subscriptions with webhook signature checks and seat limits",
      "JWT and Google OAuth sign-in with two-factor login",
      "Transactional MySQL stored procedures with row locking",
      "Migrated production MongoDB to MySQL with a planned cutover and rollback window, cutting database cost",
      "65 automated tests gate GitHub Actions deploys to dev, QA and production",
    ],
    tech: ["React", "TypeScript", "Node.js", "Express", "MySQL", "Stripe", "GitHub Actions"],
  },
  {
    name: "Rallix",
    image: "/projects/rallix.png",
    url: "https://rallix.com.au",
    tagline: "Badminton club and tournament PWA",
    description:
      "A progressive web app for clubs to run memberships and tournaments, with live scores on players' phones.",
    points: [
      "Real-time live match scores with Socket.IO rooms and auto-rejoin",
      "Round-robin, group-stage and knockout tournament engines",
      "Memberships, document verification, QR club lookup and an admin dashboard",
      "Stripe payments with webhooks, PDF receipts and Google sign-in",
    ],
    tech: ["React 19", "Redux Toolkit", "Node.js", "Express 5", "MongoDB", "Socket.IO", "Stripe"],
  },
  {
    name: "Cerberus",
    image: "/projects/cerberus.png",
    url: "https://github.com/AmalJose-01/Cerberus",
    tagline: "Security scanner for code and websites",
    description:
      "A command-line tool that finds security problems in your own code and sites, ranks them by urgency and explains how to fix each one in plain steps.",
    points: [
      "Checks code, packages, GitHub settings and running sites, then saves a PDF report",
      "Safety limits live in code: exact scope, proof of site ownership and no writes",
      "Optional Claude review has read-only tools, and its quotes are checked against the file",
    ],
    tech: ["Command line", "Static analysis", "Claude API", "GitHub Actions", "SARIF"],
  },
  {
    name: "Aussie Job Hunt",
    image: "/projects/aussie.png",
    url: "https://github.com/AmalJose-01/aussie-job-hunt",
    tagline: "Open-source Claude Code plugin",
    description:
      "A plugin that searches SEEK and LinkedIn, scores jobs against a profile, writes Australian-style resumes and tracks applications.",
    points: [
      "ATS-style keyword scoring of a resume against a job ad",
      "Generates Word resumes and cover letters with no extra dependencies",
      "Excel tracker for submitted, ready and skipped applications",
    ],
    tech: ["Claude Code", "Plugin skills", "Excel tracker", "Word documents"],
  },
];

export const education = [
  { title: "Bachelor of Computer Science", org: "MG University", year: "2008 – 2011" },
  { title: "IBM Full-Stack Software Developer Certificate", org: "IBM", year: "2025" },
  { title: "Microsoft 365 Identity & Services (MS-100)", org: "Microsoft", year: "2025" },
];
