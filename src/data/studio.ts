export interface WorkItem {
  id: string;
  index: string;
  title: string;
  year: string;
  category: string;
  summary: string;
  metrics: string;
  stack: string[];
  href?: string;
  repoUrl?: string;
}

export interface LabItem {
  id: string;
  title: string;
  status: "shipped" | "oss" | "prototype";
  summary: string;
  tech: string;
  href?: string;
}

export const studio = {
  name: "eim studio",
  domain: "eim.studio",
  location: "seattle",
  founded: "est. 2026",
  email: "hello@eim.studio",
  github: "https://github.com/eim-studio",
  availability: "available for select projects",
  hero: {
    headlineLine1: "small, sharp software",
    headlineLine2: "built with care.",
    description:
      "an independent studio crafting fast web apps, developer tools, and calm interfaces — designed and engineered from first principles.",
    metaLeft: "software · interfaces · small tools",
  },
  nav: [
    { index: "01", label: "work", href: "#work" },
    { index: "02", label: "labs", href: "#labs" },
    { index: "03", label: "about", href: "#about" },
  ],
  work: [
    {
      id: "walty",
      index: "01",
      title: "walty",
      year: "2026",
      category: "ios · sports analytics",
      summary:
        "native swiftui pwhl tracker and deep analytics companion for ios, backed by a cached, hardened vercel typescript api with 2,500-season monte carlo playoff odds, shot charts, and on-device apple intelligence insights.",
      metrics: "ios + fluid compute api",
      stack: ["swiftui", "swift charts", "typescript", "vercel"],
      repoUrl: "https://github.com/ethanimooney/walty",
    },
    {
      id: "kitcrate",
      index: "02",
      title: "kitcrate",
      year: "2026",
      category: "ios · outdoor utility",
      summary:
        "tactile outdoor gear locker, storage crate organizer, and pack baseweight calculator for ios — paired with a next.js backend and ai vision receipt scanner powered by vercel ai gateway.",
      metrics: "swift 6 · ai receipt parsing",
      stack: ["swiftui", "next.js", "ai gateway", "sign in with apple"],
      href: "https://www.kitcrate.app",
      repoUrl: "https://github.com/ethanimooney/kitcrate",
    },
    {
      id: "olive",
      index: "03",
      title: "olive",
      year: "2026",
      category: "web & ios · calendar tool",
      summary:
        "converts nurse schedule screenshots into rfc 5545 .ics files for one-tap apple calendar import, with gemini vision shift parsing, all-day defaults, and interactive pre-export editing.",
      metrics: "web + ios · one-tap .ics",
      stack: ["next.js", "typescript", "gemini vision", "swiftui"],
      href: "https://www.olivecal.app",
      repoUrl: "https://github.com/ethanimooney/olive",
    },
  ] satisfies WorkItem[],
  labs: [
    {
      id: "g1-grid",
      title: "g1-grid",
      status: "oss",
      summary:
        "swiss geometric svg mark generator and optical-balance grid inspector for browser and figma.",
      tech: "svg · typescript",
      href: "https://github.com/eim-studio",
    },
    {
      id: "quiet-diff",
      title: "quiet-diff",
      status: "shipped",
      summary:
        "minimalist terminal and web viewer for structural json and lockfile diffs without visual clutter.",
      tech: "cli · web",
      href: "https://github.com/eim-studio",
    },
    {
      id: "edge-bench",
      title: "edge-bench",
      status: "prototype",
      summary:
        "multi-region ttfb and cold-start profiler comparing serverless and edge runtimes in real time.",
      tech: "edge · telemetry",
      href: "https://github.com/eim-studio",
    },
    {
      id: "mono-notes",
      title: "mono-notes",
      status: "shipped",
      summary:
        "offline-first scratchpad with markdown tables, keyboard command palette, and instant local export.",
      tech: "local-first · pwa",
      href: "https://github.com/eim-studio",
    },
  ] satisfies LabItem[],
  about: {
    lead: "eim studio is an independent design and engineering practice based in seattle.",
    body: "we partner with founders and product teams to ship focused web applications, developer tools, and design systems. no agency layers, no bloated roadmaps — just direct collaboration from first sketch to production deploy.",
    principles: [
      {
        index: "01",
        title: "speed as a feature",
        detail:
          "fast load times, crisp transitions, and zero layout shift are baseline craft, not polish.",
      },
      {
        index: "02",
        title: "calm by default",
        detail:
          "clear typography, restrained color, and purposeful density over loud visual noise.",
      },
      {
        index: "03",
        title: "end-to-end ownership",
        detail:
          "brand systems, interface design, frontend architecture, and production infrastructure under one roof.",
      },
    ],
    capabilities: [
      "fast web apps",
      "developer tools",
      "calm interfaces",
      "design systems",
      "brand & identity",
      "edge infrastructure",
    ],
  },
} as const;
