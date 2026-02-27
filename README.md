# Velocity Landscapes Marketing Site

Next.js App Router marketing site for Velocity Landscapes.

## Local Development

```bash
npm run dev
```

Open `http://localhost:3000`.

## Route Structure

- `/` Authority homepage
- `/projects`
- `/contact`
- `/paver-patios-tacoma`
- `/retaining-walls-tacoma`
- `/commercial-landscaping-tacoma`
- `/weekly-landscape-maintenance-tacoma`
- `/artificial-turf-installation-tacoma`
- `/lp/pavers-tacoma`
- `/lp/retaining-walls-tacoma`
- `/lp/weekly-landscape-service`
- `/lp/commercial-landscape-maintenance`

## SEO Files

- `app/layout.tsx` (metadata base + OG/Twitter + icons)
- `app/sitemap.ts`
- `app/robots.ts`

## Brand Assets

Stored locally in `/public/brand/velocity` and `/public` icons.

## Vercel Notes

- Framework preset: `Next.js`
- Root directory: project root (`velocity-landscapes-marketing`)
- Build command: `npm run build`
- Output: default Next.js output

## Inquiry Email Delivery

All form inquiries post to `POST /api/inquiries` and are sent to `velocitylandscapesllc@gmail.com`.

Required environment variable:

- `RESEND_API_KEY`

Optional:

- `INQUIRY_FROM_EMAIL` (default: `onboarding@resend.dev`)
