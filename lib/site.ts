export const site = {
  name: "Novirell Studio",
  tagline: "An independent web design studio",
  description:
    "Novirell Studio is an independent web design studio crafting brand identities, websites, and digital products for companies that care about the details.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://novirell-studio.vercel.app",
  email: "hello@novirell.studio",
  location: "Vienna, Austria — working worldwide",
} as const;

export const navigation = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
