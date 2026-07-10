# Novirell Studio

Marketing website for **Novirell Studio**, an independent web design studio — built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Stack

- [Next.js 16](https://nextjs.org) with the App Router (fully static output)
- [TypeScript](https://www.typescriptlang.org) in strict mode
- [Tailwind CSS v4](https://tailwindcss.com) with a custom design-token theme
- Fonts: Fraunces (display) and Geist (body) via `next/font`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command         | Description                        |
| --------------- | ---------------------------------- |
| `npm run dev`   | Start the development server       |
| `npm run build` | Create the production build        |
| `npm run start` | Serve the production build locally |
| `npm run lint`  | Lint with ESLint                   |

## Project structure

```
app/          Routes: home, /work, /services, /about, /contact,
              plus 404, sitemap, robots, and favicon
components/   Shared UI (header, footer, cards, contact form, reveal)
lib/          Site config and content data (projects, services)
```

All pages are statically prerendered; there is no backend. The contact form
composes an email in the visitor's mail client.

## Deployment

The site deploys to [Vercel](https://vercel.com) with zero configuration.
Optionally set `NEXT_PUBLIC_SITE_URL` to the production URL (used for
metadata, sitemap, and robots); it defaults to
`https://novirell-studio.vercel.app`.

## License

[MIT](./LICENSE)
