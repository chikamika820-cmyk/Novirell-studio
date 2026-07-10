export type Project = {
  slug: string;
  name: string;
  sector: string;
  year: string;
  services: string[];
  summary: string;
  featured: boolean;
  /** Cover art: CSS gradient stops and the oversized display glyph. */
  cover: { from: string; to: string; glyph: string };
};

export const projects: Project[] = [
  {
    slug: "meridian-capital",
    name: "Meridian",
    sector: "Private equity",
    year: "2026",
    services: ["Brand identity", "Web design", "Development"],
    summary:
      "A restrained, editorial web presence for a private equity firm — built to read like a well-set annual report rather than a pitch deck.",
    featured: true,
    cover: { from: "#1d2430", to: "#0b0b0e", glyph: "M" },
  },
  {
    slug: "auberge-collective",
    name: "Auberge",
    sector: "Boutique hospitality",
    year: "2026",
    services: ["Brand identity", "Art direction", "Web design"],
    summary:
      "Identity and booking experience for a collective of alpine guesthouses, translating quiet hospitality into a warm digital welcome.",
    featured: true,
    cover: { from: "#2e2318", to: "#0b0b0e", glyph: "A" },
  },
  {
    slug: "veldt-analytics",
    name: "Veldt",
    sector: "Climate analytics",
    year: "2025",
    services: ["Product design", "Design system", "Development"],
    summary:
      "A data-dense analytics product made legible — a design system and marketing site that let complex climate models speak plainly.",
    featured: true,
    cover: { from: "#16281f", to: "#0b0b0e", glyph: "V" },
  },
  {
    slug: "solstice-atelier",
    name: "Solstice",
    sector: "Jewellery atelier",
    year: "2025",
    services: ["E-commerce", "Art direction", "Development"],
    summary:
      "An e-commerce experience for a jewellery atelier where the interface steps back and the craftsmanship carries the page.",
    featured: true,
    cover: { from: "#2b1f2c", to: "#0b0b0e", glyph: "S" },
  },
  {
    slug: "norda-legal",
    name: "Norda",
    sector: "Law practice",
    year: "2024",
    services: ["Brand identity", "Web design"],
    summary:
      "A modern identity for a heritage law practice — confident typography and a structure that makes forty years of work easy to navigate.",
    featured: false,
    cover: { from: "#1f2733", to: "#0b0b0e", glyph: "N" },
  },
  {
    slug: "ferro-workshop",
    name: "Ferro",
    sector: "Furniture workshop",
    year: "2024",
    services: ["Web design", "Photography direction", "Development"],
    summary:
      "A portfolio site for a steel furniture workshop, pairing heavy materials with a deliberately light, fast front end.",
    featured: false,
    cover: { from: "#302017", to: "#0b0b0e", glyph: "F" },
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
