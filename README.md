# Apex Dreams Ltd — Website

A multi-page React site for Apex Dreams Ltd / RootMax Bitters, built with
[Vite](https://vitejs.dev) + React + React Router, backed by
[Supabase](https://supabase.com) for the product catalog, careers listings,
distributor applications, and admin login. Plain CSS (no framework) using
CSS custom properties for the design tokens.

## Pages

- `/` — Home
- `/about` — About Apex Dreams (mission, vision, values, story, slogan)
- `/our-bitters` — RootMax Bitters, plus any products you've published from the admin dashboard
- `/coming-soon` — teaser page, shows any products marked "coming soon" in the admin dashboard
- `/careers` — open job listings, managed from the admin dashboard
- `/contact` — "Why Partner With Us" + the full distributor application form
- `/privacy`, `/terms` — placeholder legal pages, replace with real copy before launch
- `/admin/login`, `/admin` — staff-only dashboard (not linked anywhere public)

## 1. Set up Supabase (required for products, careers, applications, and admin login)

1. Create a free project at [supabase.com](https://supabase.com).
2. In your project, go to **SQL Editor → New query**, paste the contents of
   `supabase/schema.sql`, and run it. This creates all the tables and the
   security rules (RLS) that keep write-access admin-only while allowing
   public read-access to published content.
3. Go to **Project Settings → API** and copy your **Project URL** and
   **anon public key**.
4. Copy `.env.example` to `.env` and fill in those two values:
   ```
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```

Until this is done, the site will still run, but products, careers,
the contact form, and admin login will not work (you'll see a console
warning about missing Supabase env vars).

## 2. Create your admin account

Admin accounts are never self-service — there is no public sign-up page.
To create your first admin:

1. In Supabase, go to **Authentication → Users → Add user**, and create a
   user with your email and a password. (You can also let them sign
   themselves up later and just promote them — see below.)
2. Go to **SQL Editor** and run:
   ```sql
   update public.profiles set role = 'admin' where email = 'you@example.com';
   ```
   (The schema automatically creates a `profiles` row for every new auth
   user with `role = 'user'` — this just promotes that row to `admin`.)
3. Go to `/admin/login` on your site and sign in with that email/password.

Repeat step 2 for anyone else you want to have dashboard access.

## 3. Getting started locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## 4. Building for production

```bash
npm run build
```

Outputs a static site to `dist/`. Preview it locally with `npm run preview`.

## 5. Deploying

`dist/` is a plain static site — deploys anywhere that serves static files:
Vercel, Netlify, Cloudflare Pages, GitHub Pages, or your own server.

**Vercel / Netlify:** point the build command at `npm run build` and the
output directory at `dist`. Both auto-detect Vite projects.

**Set your environment variables on the host too** — `.env` is only for
local development and is gitignored. In Vercel/Netlify's dashboard, add
`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under the project's
environment variables. Vite bakes these in at *build* time, so if you
change them later you need to trigger a new deploy for it to take effect.

**Single-page-app routing:** because this uses client-side routing, your
host needs a rewrite rule sending all paths to `index.html`:
- Netlify: `public/_redirects` is already included (`/* /index.html 200`)
- Vercel: `vercel.json` is already included with the equivalent rewrite
- nginx: `try_files $uri /index.html;`

## The admin dashboard

At `/admin` (after signing in at `/admin/login`), staff can:
- **Products** — add/edit/delete products, and set each one's status:
  `draft` (hidden), `coming_soon` (shows on the Coming Soon page), or
  `published` (shows on the Our Bitters page).
- **Careers** — post/edit/delete job openings, and open/close them.
- **Applications** — read submitted distributor applications from the
  Contact page (this tab is read-only by design).

The dashboard route is not linked from any public page or nav menu —
it's only reachable if you know the URL, and it's further gated by
Supabase auth + an admin role check (enforced server-side via Postgres
row-level security, not just hidden in the frontend).

## Things to double-check before launch

1. **Real contact details** — email, phone, address, and social links in
   `src/components/Footer.jsx` are placeholders.
2. **Legal pages** — `/privacy` and `/terms` are placeholder text; have
   real copy reviewed by counsel, especially given the distributor
   application form collects personal/business data.
3. **Domain-specific SEO** — update the `<title>` and meta description in
   `index.html`, add Open Graph tags and a favicon.
4. **Age verification** (`src/components/AgeGate.jsx`) — a simple
   client-side gate stored in `sessionStorage`. If you have compliance
   requirements for alcohol marketing in your target markets, have this
   reviewed — requirements vary by country.
5. **Images** — photos in `public/images/` are the ones you provided.
   When adding new products via the admin dashboard, upload additional
   photos into `public/images/` (or a hosting service) and reference
   their URL in the product's "Image URL" field.

## Design notes

- **Palette:** deep navy background with warm gold accents (see the
  `:root` variables at the top of `src/styles/index.css`), a small
  moss-green accent reserved for botanical/ingredient content.
- **Type:** Fraunces (serif, display/headings) + Work Sans (sans, body/UI).
- **Root-line motif:** the thin branching gold line
  (`src/components/RootDivider.jsx`) echoes the tree-root emblem on the
  RootMax bottle label — the one recurring structural device used
  throughout the site.
- **Icons:** simple stroke-based icons (`src/components/Icons.jsx`) in the
  same gold line-art style, rather than filled/solid icon packs.
