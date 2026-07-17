export type Product = {
  slug: string;
  name: string;
  category: string;
  description: string;
  price: string;
  /** Which stylized 3D-Render the product card shows. */
  variant: "jar" | "tube" | "bottle";
  /** Gradient stops for the product body. */
  tone: [string, string];
};

export const products: Product[] = [
  {
    slug: "brow-tint-bordeaux",
    name: "Brow Tint № 1",
    category: "Brauenfarbe",
    description:
      "Cremige Profi-Färbung in sechs Nuancen — deckend, langanhaltend und sanft zur Haut.",
    price: "24 €",
    variant: "jar",
    tone: ["#8a3a44", "#4c1f26"],
  },
  {
    slug: "lash-serum",
    name: "Lash Serum Nuit",
    category: "Wimpernserum",
    description:
      "Peptid-Serum für dichtere, kräftigere Wimpern — jeden Abend ein Strich entlang des Wimpernkranzes.",
    price: "39 €",
    variant: "bottle",
    tone: ["#5e2730", "#2e1216"],
  },
  {
    slug: "brow-gel",
    name: "Sculpt Gel Clear",
    category: "Brauengel",
    description:
      "Transparentes Fixiergel mit flexiblem Halt — legt jedes Härchen in Form, ohne zu verkleben.",
    price: "19 €",
    variant: "tube",
    tone: ["#c9b29a", "#a3866a"],
  },
  {
    slug: "henna-powder",
    name: "Henna Poudre",
    category: "Henna Brows",
    description:
      "Fein vermahlenes Henna für den weichen Puder-Effekt — mischbar für jede Zwischennuance.",
    price: "29 €",
    variant: "jar",
    tone: ["#7a5a41", "#4a3427"],
  },
  {
    slug: "care-oil",
    name: "Repair Öl Amande",
    category: "Pflege",
    description:
      "Mandel- und Rizinusöl beruhigen Haut und Härchen nach jeder Färbung oder Lamination.",
    price: "22 €",
    variant: "bottle",
    tone: ["#b09173", "#7c5f47"],
  },
  {
    slug: "tint-remover",
    name: "Tint Remover Doux",
    category: "Reinigung",
    description:
      "Entfernt Farbreste präzise von der Haut — ohne Reiben, ohne Rötungen, ohne Rückstände.",
    price: "16 €",
    variant: "tube",
    tone: ["#e8ddcf", "#c9b29a"],
  },
];

export type Shade = {
  name: string;
  description: string;
  tone: [string, string];
};

/** Färbe-Nuancen für die Farbwelten-Galerie. */
export const shades: Shade[] = [
  {
    name: "Tiefschwarz",
    description: "Maximale Definition für Wimpern",
    tone: ["#2a2528", "#121013"],
  },
  {
    name: "Graphit",
    description: "Kühles Dunkelgrau für aschige Typen",
    tone: ["#5a5560", "#332f38"],
  },
  {
    name: "Espresso",
    description: "Warmes Dunkelbraun, unser Klassiker",
    tone: ["#4e372b", "#2b1d16"],
  },
  {
    name: "Kastanie",
    description: "Nussbraun mit weicher Wärme",
    tone: ["#6e4a36", "#43291d"],
  },
  {
    name: "Rotwein",
    description: "Tiefes Bordeaux für dunkles Haar",
    tone: ["#722f37", "#41191f"],
  },
  {
    name: "Dunkelbeige",
    description: "Sanfte Nuance für helle Typen",
    tone: ["#b39370", "#8a6b4e"],
  },
];
