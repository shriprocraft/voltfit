# VOLT FIT website

Next.js (App Router), TypeScript, Tailwind CSS v4, shadcn-style components, Lucide, Framer Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Before going live
- Set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) to the real domain, then rebuild.
- Confirm you have the rights to the hero photo, including permission from the person shown. It is also used in `og.jpg`.
- Photos other than the hero are CC0 or CC BY 2.0 from Wikimedia Commons (`src/config/credits.json`, shown on `/credits`). Keep that page while CC BY photos are in use. Replace them with real Volt Fit photos via `src/config/images.ts`.
- Add social profile URLs and the Google Business Profile review link in `src/config/site.ts`.
- The newsletter form is a frontend placeholder (`src/components/sections/newsletter.tsx`); connect an email service to make it real.
