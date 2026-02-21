# Fareezy Tracker (Vercel + Neon Postgres)

This app is now Vercel-ready using:
- Next.js App Router
- Neon serverless driver (`@neondatabase/serverless`)
- API route storage at `/api/sessions`

## Storage model

Sessions are stored in Postgres table `tracker_sessions` with:
- `tracker_id`
- `hour_number`
- `completed_date`
- `added_seq`
- `created_at`

The table is auto-created on first API request.

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Add env vars in `.env.local` (copy from `.env.example`):

- `DATABASE_URL` (preferred)
- `POSTGRES_URL` (fallback, optional if `DATABASE_URL` is set)
- optional `TRACKER_ID`
- optional `APP_PASSWORD` (defaults to `mohmad`)

3. Run dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Push this folder to a Git repo.
2. Import project in Vercel.
3. Add Neon Postgres (or Vercel's Neon integration) from the Vercel dashboard.
4. Ensure env var `DATABASE_URL` is present.
5. Optional: set `APP_PASSWORD` if you want to override `mohmad`.
6. Deploy.

## Notes

- Session completion data is now DB-backed and shared across devices using the same deployment/database.
- Milestone notification state remains browser-local (`localStorage`) so milestone banners do not repeat on the same browser.
