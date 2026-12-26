# manudevlab.com

The website for **Manudev Lab**: a showroom of services and products where clients can try examples and request a quote.

- `/` overview of services, products and how to hire
- `/services` and `/services/<slug>` one page per service, with an example
- `/products` and `/products/<slug>` one page per product, with its stage and an example
- `/hire` the steps, the request form and common questions

Built with Next.js (App Router) and TypeScript. The fonts are self-hosted through Fontsource.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where to edit things

| What | File |
| --- | --- |
| Services and hiring steps | `src/data/services.ts` |
| Products and their stage | `src/data/products.ts` |
| Examples (always labelled as demos) | `src/components/demos/` |
| Contact email (hidden from bots) | `src/components/EmailLink.tsx` |
| Common questions | `src/app/hire/page.tsx` |
| Colors, fonts and styles | `src/app/globals.css` |

The request form opens the visitor's email app with the message filled in. The site does not store or send anything itself.

## Deploy

This is a standard Next.js app, so it deploys to Vercel without extra setup:

1. Import the repository in Vercel.
2. Add `manudevlab.com` under Project → Settings → Domains.
