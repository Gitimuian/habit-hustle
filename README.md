# Habit Hustle

Next.js app with real user accounts (signup/login via NextAuth + Prisma) and
the page structure you asked for: landing page variants, company pages,
theme docs, and a protected dashboard that saves data per user.

## Project structure

```
app/
  page.js                          → homepage
  landing-pages/landing-1/         → landing variant 1
  landing-pages/landing-2/         → landing variant 2
  company/about/                   → about page
  company/contact/                 → contact page
  blog/                            → blog listing
  theme/get-started/               → setup docs
  theme/style-guide/               → color + component reference
  theme/theme-setup/               → architecture overview
  theme/customizing-habit-hustle/  → customization guide
  login/, signup/                  → auth pages
  dashboard/                       → protected page, shows saved habits
  api/auth/[...nextauth]/          → NextAuth login endpoint
  api/signup/                      → account creation endpoint
  api/habits/                      → saved-data endpoint (example)
components/
  Header.js, Footer.js, AddHabitForm.js
lib/
  auth.js     → NextAuth config
  prisma.js   → database client
prisma/
  schema.prisma → User + Habit models
```

## Local setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the environment file and fill in real values:
   ```bash
   cp .env.example .env
   ```
   Generate a secret for `NEXTAUTH_SECRET`:
   ```bash
   openssl rand -base64 32
   ```
3. Create the database and tables:
   ```bash
   npx prisma migrate dev --name init
   ```
4. Run the dev server:
   ```bash
   npm run dev
   ```
5. Visit `http://localhost:3000`, click **Sign Up**, create an account, and
   you'll be redirected to `/dashboard` where you can add and see saved
   habits tied to your account.

## Deploying to Vercel (free tier)

The one thing to know: **SQLite (the default here) won't work on Vercel.**
Vercel's functions are serverless and don't keep a persistent file system,
so you need a real hosted database for production. Free options that work
well with Prisma:

- **Neon** (Postgres, generous free tier) — neon.tech
- **Vercel Postgres** — built into the Vercel dashboard
- **Supabase** (Postgres, free tier) — supabase.com

Steps:

1. Create a free Postgres database with one of the above and copy its
   connection string.
2. In `prisma/schema.prisma`, change:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
3. Push your project to a GitHub repo.
4. In Vercel, **Add New Project → Import your repo**.
5. In the Vercel project's **Environment Variables**, add:
   - `DATABASE_URL` — your Postgres connection string
   - `NEXTAUTH_SECRET` — same kind of value as local, but generate a fresh one
   - `NEXTAUTH_URL` — your live URL, e.g. `https://your-project.vercel.app`
6. Deploy. Vercel runs `npm install` and `npm run build` automatically,
   which also runs `prisma generate`.
7. After the first deploy, run the migration against your production
   database once (from your local machine, with `DATABASE_URL` pointed at
   production):
   ```bash
   npx prisma migrate deploy
   ```

## Extending "saved data"

The `Habit` model in `prisma/schema.prisma` is the example of per-user
saved data. To add more (e.g. saved products, notes, goals):

1. Add a new model to `schema.prisma`, related to `User` the same way
   `Habit` is.
2. Run `npx prisma migrate dev --name add-<thing>`.
3. Copy the pattern in `app/api/habits/route.js` for a new API route.
4. Copy the pattern in `components/AddHabitForm.js` for the form.
