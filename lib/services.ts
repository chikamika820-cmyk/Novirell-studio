export type Service = {
  number: string;
  name: string;
  description: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    number: "01",
    name: "Brand identity",
    description:
      "The foundations a company stands on: a name given shape, a voice given rules, a mark that still feels right ten years on.",
    deliverables: [
      "Positioning & messaging",
      "Logo & visual identity",
      "Typography & colour systems",
      "Brand guidelines",
    ],
  },
  {
    number: "02",
    name: "Web design",
    description:
      "Websites designed like publications — clear hierarchy, honest copy, and layouts that hold up on every screen and in every language.",
    deliverables: [
      "Information architecture",
      "Art direction",
      "Responsive UI design",
      "Prototyping & motion",
    ],
  },
  {
    number: "03",
    name: "Development",
    description:
      "Fast, accessible front ends built on modern tooling. We ship code we are happy to maintain — measured, tested, and boring in the best way.",
    deliverables: [
      "Next.js & React builds",
      "CMS integration",
      "Performance & accessibility",
      "Analytics & SEO foundations",
    ],
  },
  {
    number: "04",
    name: "Product design",
    description:
      "Interfaces for software people use every day. We turn dense workflows into calm screens, and one-off features into coherent systems.",
    deliverables: [
      "UX research & flows",
      "Interface design",
      "Design systems",
      "Developer handoff",
    ],
  },
];

export const process = [
  {
    number: "01",
    name: "Discover",
    description:
      "We start with questions, not mockups — your goals, your audience, and what the current site fails to say. Every engagement begins with a written brief we both sign off on.",
  },
  {
    number: "02",
    name: "Design",
    description:
      "Art direction and structure first, pixels second. You see real pages with real copy early, and we iterate in the open until the direction is unmistakably yours.",
  },
  {
    number: "03",
    name: "Build",
    description:
      "The approved design becomes a fast, accessible production build. No surprises at launch — you review the real site on real devices throughout.",
  },
  {
    number: "04",
    name: "Launch",
    description:
      "We handle deployment, redirects, and analytics, then stay close after release. Most clients keep us on for measured, monthly improvements.",
  },
];
