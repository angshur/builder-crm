# Builder CRM (waitlist)

Everyone can build now. Few people press send. This repo is the waitlist page for Builder CRM: a closer, not a CRM.

## Run locally
```
npm install
npm run dev   # http://localhost:3000
```
Without `DATABASE_URL`, signups go to `.data/signups.json` (git-ignored).

## Deploy (Vercel)
1. Import the repo in Vercel.
2. Add a Neon Postgres database from the Vercel Marketplace; it sets `DATABASE_URL`. The `signups` table is created on the first signup (`sql/schema.sql`).
3. Set `EXPORT_KEY` to a long random string. Export signups as CSV at `/api/signup?key=<EXPORT_KEY>`.

## Lint
`npm run lint` (Biome).
