# Bank Exam Preparation Platform

Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Supabase Auth, Prisma, and Supabase PostgreSQL.

## What this app includes

- Email/password sign up, login, forgot password, reset password, and logout
- Protected routes with Supabase session refresh middleware
- User profile, dashboard analytics, revision tracking, bookmarks, and practice attempts
- IndiaBix-inspired UI with white backgrounds and blue accents
- Local fallback cache for resilience plus Supabase-backed persistence
- Prisma-powered database access for user progress and attempts

## Environment variables

Create a `.env.local` file from `.env.example`:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
DATABASE_URL=
DIRECT_URL=
NEXT_PUBLIC_SITE_URL=https://bank-exam.vercel.app
```

## Supabase setup

1. Create a Supabase project.
2. Run the SQL in `supabase/schema.sql` in the SQL editor.
3. Enable email/password auth in Supabase.
4. In Supabase Auth, set the site URL to `https://bank-exam.vercel.app` and add allowed redirect URLs for `https://bank-exam.vercel.app/login` and `https://bank-exam.vercel.app/reset-password`.
5. Add the environment variables above to Vercel.
6. Run `npm run db:push` or `npx prisma db push` if you want Prisma to sync the schema to your database.

## Run locally

```bash
npm install
npm run prisma:generate
npm run dev
```

## Deploy to Vercel

1. Push the repo to GitHub.
2. Import the project into Vercel.
3. Add the Supabase environment variables in the Vercel project settings.
4. Set `NEXT_PUBLIC_SITE_URL` to `https://bank-exam.vercel.app`.
5. Deploy.

## Architecture notes

- `app/` contains the routes and API handlers.
- `components/` holds reusable UI and page sections.
- `data/subjects.ts` contains the mock study content used by the UI.
- `services/learning.ts` computes analytics and normalizes database state.
- `lib/prisma.ts` exposes the shared Prisma client used by the API routes.
- `supabase/` contains the client, server, middleware, and schema files.
- `hooks/use-learning-storage.ts` hydrates and caches the authenticated dashboard state.
