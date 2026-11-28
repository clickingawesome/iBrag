# iBrag web app (MVP)

Career prep from the hiring side of the desk. Next.js 16 (App Router, Cache Components) + Tailwind CSS v4 + Supabase (Google sign-in) on Netlify.

Business context: [`docs/IBRAG_CONTEXT.md`](docs/IBRAG_CONTEXT.md).

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

Everything works without Supabase configured: marketing pages, blog, quizzes and lead forms run, and sign-in shows a "founding list" form instead of Google.

## What's in here

| Area | Where |
| --- | --- |
| Marketing pages, mega menu, footer | `src/app/*`, `src/components/Header.tsx`, `Footer.tsx` |
| Content (features, audiences, pricing, FAQs, blog posts, quizzes) | `src/content/*` — edit these files to change copy |
| Blog | `/blog`, `/blog/[slug]`, RSS at `/blog/feed.xml`, per-post OG images |
| Free quizzes (no sign-up) | `/quizzes/work-style`, `/quizzes/interview-ready` |
| Lead capture | `POST /api/lead` → Supabase `leads` table |
| Auth | `/login` (Google via Supabase), `/auth/callback`, `/auth/signout`, `/dashboard` |
| Referral program | `?ref=CODE` cookie (set in `src/proxy.ts`) → credited at sign-up by `claim_referral()`; reward a free month with `reward_referral()` from the payment webhook |
| SEO / AEO | `sitemap.xml`, `robots.txt` (AI crawlers allowed), `llms.txt`, `llms-full.txt`, JSON-LD (Organization, WebSite, Person, BlogPosting, FAQPage, Product/Offer, HowTo, BreadcrumbList), canonical URLs, Open Graph + Twitter cards |
| Analytics and verification | GA4, Google Search Console and Bing via env vars (see `.env.example`) |
| Database | `supabase/migrations/0001_init.sql` |
| Design system | `/design-system` (noindex), `docs/DESIGN_SYSTEM.md`, logo files in `public/brand/` |

## Go-live checklist

### 1. Supabase
1. Create a Supabase project. In the SQL editor, run `supabase/migrations/0001_init.sql`.
2. Authentication > Providers > Google: enable it and paste the Google OAuth client ID and secret (step 2).
3. Authentication > URL Configuration: Site URL = your production URL; add redirect URLs `https://YOUR-DOMAIN/auth/callback` and `http://localhost:3000/auth/callback`.

### 2. Google OAuth client
1. Google Cloud Console > APIs & Services > Credentials > Create OAuth client ID (Web application).
2. Authorized redirect URI: `https://<your-project-ref>.supabase.co/auth/v1/callback`.
3. OAuth consent screen: app name iBrag, support email, logo, privacy and terms URLs (`/privacy`, `/terms`).

### 3. Netlify environment variables
Set in Netlify > Project configuration > Environment variables:
`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION`. Redeploy after changing them.

### 4. Search and analytics
1. **GA4:** create a web data stream for the domain, copy the `G-` ID into `NEXT_PUBLIC_GA_MEASUREMENT_ID`.
2. **Google Search Console:** add a URL-prefix property, choose "HTML tag", copy only the `content` value into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, verify, then submit `https://YOUR-DOMAIN/sitemap.xml`. (A Domain property via DNS TXT also works.)
3. **Bing Webmaster Tools:** import from Search Console (fastest) or use the meta tag option with `NEXT_PUBLIC_BING_SITE_VERIFICATION`; submit the sitemap. Bing also feeds IndexNow-based engines.
4. Check `https://YOUR-DOMAIN/robots.txt`, `/sitemap.xml` and `/llms.txt` load, and run a page through Google's Rich Results Test.

### 5. Before launch
- The Spark logo is the production vector (`src/components/logo-paths.ts`). Design rules live in `docs/DESIGN_SYSTEM.md` and at `/design-system`.
- Have an attorney review `/privacy` and `/terms` (marked as drafts).
- Nicole and Nick review articles published under their names.
- Connect Stripe checkout (pricing buttons currently lead to sign-in and the founding list).

## Crawlability notes
Marketing pages are prerendered static HTML, the mega menu links are in the HTML even when closed, and the proxy only touches app routes, so bots get fast, complete pages. Private areas (`/dashboard`, `/auth`, `/login`, `/api`) are disallowed in robots and sent `X-Robots-Tag: noindex`.
