# Ouji

Website für **Ouji**, ein Beauty-Studio für Augenbrauen, Wimpern und
professionelles Färben — gebaut mit Next.js (App Router), TypeScript und
Tailwind CSS. Design: Apple-inspirierter Look in Rotwein und Dunkelbeige mit
interaktiven 3D-Elementen (CSS-3D, ohne zusätzliche Bibliotheken).

## Stack

- [Next.js 16](https://nextjs.org) mit App Router (vollständig statisch)
- [TypeScript](https://www.typescriptlang.org) im Strict Mode
- [Tailwind CSS v4](https://tailwindcss.com) mit eigenem Design-Token-Theme
- Fonts: Fraunces (Display) und Geist (Fließtext) via `next/font`

## Loslegen

```bash
npm install
npm run dev
```

Dann [http://localhost:3000](http://localhost:3000) öffnen.

### Skripte

| Befehl          | Beschreibung                          |
| --------------- | ------------------------------------- |
| `npm run dev`   | Entwicklungsserver starten            |
| `npm run build` | Produktions-Build erzeugen            |
| `npm run start` | Produktions-Build lokal ausliefern    |
| `npm run lint`  | Mit ESLint prüfen                     |

## Projektstruktur

```
app/          One-Pager (Startseite mit allen Sektionen),
              404, Sitemap, Robots und Favicon
components/   UI (Header, Footer, 3D-Hero, Tilt-Cards,
              Produkt-Renderings, Buchungsformular, Reveal)
lib/          Site-Konfiguration und Inhalte
              (Behandlungen, Produkte, Farbnuancen)
```

Alle Seiten werden statisch vorgerendert; es gibt kein Backend. Das
Buchungsformular öffnet eine vorausgefüllte E-Mail im Mail-Programm der
Besucherin.

## Deployment

Die Site lässt sich ohne Konfiguration auf [Vercel](https://vercel.com)
deployen. Optional `NEXT_PUBLIC_SITE_URL` auf die Produktions-URL setzen
(für Metadaten, Sitemap und Robots); Standard ist
`https://ouji-beauty.vercel.app`.

## Lizenz

[MIT](./LICENSE)
