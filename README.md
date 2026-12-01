# douglasmgalloway.com

Site for Douglas M. Galloway's consulting practice, Business Strategy & Digital Engagement Consulting.

## Stack

- Astro 5 (server output) on Vercel
- Plain CSS with design tokens in `src/styles/global.css`
- Fonts: Fraunces (headlines), Inter (body), IBM Plex Mono (small labels)
- Contact form: Formspree

## Run locally

```bash
npm install
npm run dev
```

## Where things live

- `src/config.ts` — booking link, email and LinkedIn URL. Update `BOOKING_URL` when the Google Calendar booking page is live.
- `src/pages` — routes. `index.astro` is the home page.
- `src/components`, `src/layouts`, `src/styles` — shared pieces.
- `archive/` — the previous site and old migration notes. Not part of the build.

## Deploy

Pushes to the production branch deploy on Vercel. Work happens on a branch; review before merging.

## Notes

- No prices appear on the public site. Pricing is discussed on the intro call.
- Do not commit `.env*` files or any credentials.
- This practice is separate from Esoteria. Do not use Esoteria's brand language here.
