export interface WorkItem {
  id: string;
  index: string;
  title: string;
  year: string;
  category: string;
  summary: string;
  metrics: string;
  stack: string[];
  logoDark: string;
  logoLight: string;
  logoLightPadded?: boolean;
  href?: string;
  hrefLabel?: string;
}

export const studio = {
  name: "eim studio",
  domain: "eim.studio",
  location: "seattle",
  founded: "est. 2026",
  email: "hello@eim.studio",
  github: "https://github.com/eim-studio",
  availability: "open to select projects",
  hero: {
    headlineLine1: "small, sharp software",
    headlineLine2: "built with care.",
    description:
      "independent software studio in seattle making fast web apps, native ios tools, and quiet interfaces.",
    metaLeft: "software · interfaces · small tools",
  },
  nav: [
    { index: "01", label: "work", href: "#work" },
    { index: "02", label: "about", href: "#about" },
  ],
  work: [
    {
      id: "walty",
      index: "01",
      title: "walty",
      year: "2026",
      category: "ios · hockey",
      summary:
        "native ios app for following the pwhl. live scores, shot charts, and playoff odds backed by a custom typescript api.",
      metrics: "ios + api",
      stack: ["swiftui", "swift charts", "typescript", "vercel"],
      logoDark: "/logos/walty-dark.svg",
      logoLight: "/logos/walty-light.svg",
      logoLightPadded: true,
      href: "https://walty.hockey",
      hrefLabel: "walty.hockey",
    },
    {
      id: "kitcrate",
      index: "02",
      title: "kitcrate",
      year: "2026",
      category: "ios · outdoors",
      summary:
        "ios gear locker for hiking and camping. track storage crates, pack baseweights, and scan gear receipts straight into your inventory.",
      metrics: "ios + next.js",
      stack: ["swiftui", "next.js", "ai gateway", "apple auth"],
      logoDark: "/logos/kitcrate-dark.png",
      logoLight: "/logos/kitcrate-light.png",
      href: "https://www.kitcrate.app",
      hrefLabel: "kitcrate.app",
    },
    {
      id: "olive",
      index: "03",
      title: "olive",
      year: "2026",
      category: "web & ios · calendar",
      summary:
        "turns nurse schedule screenshots into apple calendar events. upload a screenshot, check the shifts, and add them in one tap.",
      metrics: "web + ios",
      stack: ["next.js", "typescript", "gemini", "swiftui"],
      logoDark: "/logos/olive-dark.svg",
      logoLight: "/logos/olive-light.svg",
      href: "https://www.olivecal.app",
      hrefLabel: "olivecal.app",
    },
  ] satisfies WorkItem[],
  about: {
    lead: "eim studio is an independent software studio in seattle.",
    body: "we design and build our own ios and web apps, and take on the occasional client project when the fit is right. most of the work sits between everyday utility software, clean interfaces, and reliable backends.",
    principles: [
      {
        index: "01",
        title: "keep it fast",
        detail:
          "pages should load right away and interactions shouldn't lag. less javascript, fewer moving parts.",
      },
      {
        index: "02",
        title: "keep it quiet",
        detail:
          "clear type, high contrast, and room to breathe instead of clutter competing for attention.",
      },
      {
        index: "03",
        title: "build the whole thing",
        detail:
          "design, frontend, ios, and backend built together instead of split across handoffs.",
      },
    ],
    capabilities: [
      "web apps",
      "ios apps",
      "developer tools",
      "design systems",
      "apis & backends",
    ],
  },
} as const;
