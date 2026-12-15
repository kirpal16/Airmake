# Airmake — Air Compressor Manufacturing Web App

Production-ready **Next.js App Router** (JavaScript) site for **Airmake** (Ahmedabad): public marketing pages with category → subcategory → product hierarchy, local SEO, and a soft-navigating admin dashboard. Optimized for **Vercel** (no full page reloads for in-app navigation via `next/link`).

## Stack

- Next.js 16 (App Router) + React 19
- Tailwind CSS v4
- Framer Motion + Lucide
- Supabase (PostgreSQL, Auth, Storage) via `@supabase/ssr`

## Quick start

```bash
npm install
cp .env.example .env.local
# fill NEXT_PUBLIC_SUPABASE_* and NEXT_PUBLIC_SITE_URL
npm run dev
```

Without Supabase env vars the site still runs using **demo catalog / dealers / jobs** so `npm run build` and Vercel previews work.

## Supabase setup

1. Create a Supabase project.
2. Open SQL Editor and run [`supabase/schema.sql`](supabase/schema.sql) (tables, RLS, storage buckets, seed data).
3. Auth → create an admin user (email/password) for `/admin/login`.
4. Copy Project URL and anon/publishable key into `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=eyJ...
NEXT_PUBLIC_SITE_URL=https://airmake.in
```

## Vercel deploy

1. Push the repo to GitHub/GitLab.
2. Import the project in [Vercel](https://vercel.com) — framework preset **Next.js**.
3. Add the same three env vars in Project Settings → Environment Variables.
4. Deploy. Soft client navigation works out of the box; no `vercel.json` required.

## Key routes

| Route | Purpose |
|-------|---------|
| `/` | Home, sizing calculator, category bento, FAQ JSON-LD |
| `/products` | Client-filtered catalog |
| `/products/category/[cat]/[sub]` | SEO landings |
| `/products/[slug]` | Product detail + quote form |
| `/dealers` `/service` `/contact` `/careers` | Forms (Server Actions, no reload) |
| `/admin/login` | Supabase Auth |
| `/admin/*` | SPA-style dashboard (sidebar stays mounted) |

## Company NAP

- **Airmake** · Founded **2023**
- 310 Sahitya Icon, Above Croma, Opp. Kush Society, Naroda–Dehgam Road, Naroda, Ahmedabad–382330
- 82000 08502 · 76002 08502
- info@airmake.in · sales@airmake.in

## Scripts

```bash
npm run dev
npm run build
npm start
npm run lint
```
