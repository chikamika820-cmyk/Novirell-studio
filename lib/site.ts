export const site = {
  name: "Ouji",
  tagline: "Brauen. Wimpern. Farbe.",
  description:
    "Ouji ist ein Beauty-Studio für Augenbrauen, Wimpern und professionelles Färben — präzise Behandlungen und ausgesuchte Kosmetikprodukte in Rotwein und Dunkelbeige.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ouji-beauty.vercel.app",
  email: "hallo@ouji.beauty",
  phone: "+49 30 120 640 88",
  location: "Berlin-Mitte, Rosenthaler Straße 42",
  hours: [
    { days: "Montag – Freitag", time: "09:00 – 19:00 Uhr" },
    { days: "Samstag", time: "10:00 – 16:00 Uhr" },
    { days: "Sonntag", time: "geschlossen" },
  ],
} as const;

export const navigation = [
  { label: "Leistungen", href: "/#leistungen" },
  { label: "Produkte", href: "/#produkte" },
  { label: "Farbwelten", href: "/#farbwelten" },
  { label: "Über uns", href: "/#ueber-uns" },
  { label: "Kontakt", href: "/#kontakt" },
] as const;
