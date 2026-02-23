# OTT — Next.js Streaming Catalog

## Project Overview

`ott` is a Next.js application (App Router) that serves a streaming/catalog UI for movies. It uses Prisma with a PostgreSQL datasource to store movie collections (general movies, top-rated, trending). The app is component-driven and organized under the `app/` folder with server and client components, dynamic routes for individual movies, and pre-generated Prisma client code for database access.

## Tech Stack

- **Framework:** Next.js (App Router)  
- **Language:** TypeScript  
- **ORM:** Prisma with `@prisma/adapter-pg` and `@prisma/client`  
- **Database:** PostgreSQL (configured via `DATABASE_URL`)  
- **UI:** Tailwind CSS + DaisyUI  
- **Runtime helpers:** `tsx` for running TypeScript scripts (dev dependency)

## Key Features

- Lists for featured categories: Indian, Top Rated, Trending Now.  
- Language-specific pages under `app/language/*`.  
- Dynamic movie pages under `app/movie/[id]/page.tsx` (and equivalents for `trending` and `top-rated`).  
- Pre-generated Prisma client available at `app/generated/prisma` used via `lib/prisma.ts`.  
- Seed script for populating `Movies`, `TopRated`, and `TrendingNow` tables: `prisma/seed.ts`.

## Project Structure (high level)

- `app/` — Next.js App Router routes and components  
  - `components/` — UI components (Navbar, footer, carousels, cards)  
  - `featured/`, `movie/`, `top-rated/`, `trending/` — route groupings  
- `app/generated/prisma` — generated Prisma client (generator configured in `prisma/schema.prisma`)  
- `lib/prisma.ts` — central Prisma client wrapper used across the app  
- `prisma/` — Prisma schema, migrations and `seed.ts`  
- `public/` — static assets  
- `postcss.config.mjs`, `tailwind` + `daisyui` — styling

## Prisma / Database

- The Prisma schema models are defined in `prisma/schema.prisma` and include `Movie`, `TopRated`, and `TrendingNow` models (all share similar fields like `title`, `genre`, `image`, `cast`, `crew`, `description`, `platform`, `language`, `rating`).  
- Generator writes the client into `app/generated/prisma` (see `generator client` block).  
- Datasource provider is set to `postgresql` and the application expects a `DATABASE_URL` environment variable.

## Getting Started — Local Setup

Prerequisites: Node.js (recommended LTS), a running PostgreSQL instance, and `DATABASE_URL` pointing to it.

1. Install dependencies

```bash
npm install
```

2. Set environment variables

Create a `.env` file in the project root with at least:

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
```

3. Generate Prisma client (if you change schema)

```bash
npx prisma generate
```

4. Apply migrations (if you want to run migrations locally)

```bash
npx prisma migrate dev
```

5. Seed the database

Run the TypeScript seed script with `tsx`:

```bash
npx tsx prisma/seed.ts
```

6. Run the app in development

```bash
npm run dev
```

Build for production

```bash
npm run build
npm start
```

## How the app uses Prisma

- `lib/prisma.ts` instantiates the Prisma client using `@prisma/adapter-pg` and `process.env.DATABASE_URL`. The generated client code is imported from `app/generated/prisma/client`.  
- Server components and data-fetching code should import the client from `lib/prisma.ts` to ensure a single shared instance in development.

## Deployment Notes

- Provide `DATABASE_URL` in your hosting environment (Vercel, Render, etc.).  
- Ensure migrations are applied before starting the app in production. On Vercel, you can run a migration/seed step during build or in a separate deploy hook.  
- If deploying to serverless/edge runtimes, verify that the Prisma adapter and connection pooling strategy are compatible with your provider.

## Contributing

- Keep UI components in `app/components` and prefer small, reusable pieces.  
- If you change the Prisma schema, update migrations and run `npx prisma generate`.  
- Add new seed data into `prisma/seed.ts` and re-run the seed command.

## Troubleshooting

- If `npm run dev` fails, check `DATABASE_URL` and that the database accepts connections.  
- If Prisma client imports fail, run `npx prisma generate` and confirm `app/generated/prisma` exists.

---


