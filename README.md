# Fine Shoe Sales & Repair — Website

Marketing website for **Fine Shoe Sales & Repair**, a family-run cobbler and shoe
repair shop at 845 Danforth Ave, Toronto. Phone-first, fully responsive, with a
full-bleed hero, services, gallery, real Google reviews, FAQ, hours, and map.

Built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, **shadcn/ui**, and
`motion` for animations.

---

## Local development

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

Other scripts:

```bash
npm run build   # production build
npm start       # serve the production build
npm run lint    # eslint
```

---

## Deploy to GitHub + Vercel

### 1. Push to GitHub

The project is already a git repository. Create an **empty** repo on GitHub
(no README/license), then:

```bash
git remote add origin https://github.com/<your-username>/fine-shoe-repair.git
git branch -M main
git push -u origin main
```

### 2. Import into Vercel

1. Go to <https://vercel.com/new> and **Import** the GitHub repo you just pushed.
2. Vercel auto-detects Next.js — no build settings needed (Build: `next build`,
   Output: automatic).
3. Click **Deploy**. You'll get a `https://<project>.vercel.app` URL.

### 3. Set your domain (recommended)

To make canonical URLs, Open Graph tags, `robots.txt`, and `sitemap.xml` point at
the right address, set **one environment variable** in Vercel:

- **Project → Settings → Environment Variables**
- Add `NEXT_PUBLIC_SITE_URL` = your live URL
  (e.g. `https://fineshoerepair.ca`, or your `*.vercel.app` URL for now)
- **Redeploy** so the change takes effect.

If you have a custom domain, add it under **Project → Settings → Domains** and set
`NEXT_PUBLIC_SITE_URL` to match.

### 4. Post-launch SEO checklist

- [ ] Confirm `https://<domain>/robots.txt` and `/sitemap.xml` load.
- [ ] Submit the sitemap in **Google Search Console** and request indexing.
- [ ] Claim/verify the **Google Business Profile** (biggest local-SEO lever) with
      NAP matching this site exactly.
- [ ] Once live reviews exist, add `sameAs` + real `aggregateRating` in
      `src/components/site/structured-data.tsx`.
- [ ] Re-run **PageSpeed Insights** on the live domain for real Core Web Vitals.

---

## Editing content

Almost everything lives in one file — **`src/lib/site.ts`**:

| What | Where |
|------|-------|
| Name, phone, address, hours, map | `SITE`, `HOURS` |
| Services list | `SERVICES` |
| Process steps | `PROCESS` |
| Customer reviews | `REVIEWS` |
| FAQ questions/answers | `FAQS` |
| Nav links | `NAV` |

**Images** are in `public/images/` (currently licensed stock photos — swap in real
workshop photos using the same filenames to replace them everywhere).

**Colors & fonts** (the "Heritage Signage" theme: Oswald + Inter, cream/oxblood
palette) are defined in `src/app/globals.css`.

**Social share image** is generated at build time by
`src/app/opengraph-image.tsx`.

---

## Project structure

```
src/
  app/
    layout.tsx            # metadata, fonts, SEO
    page.tsx              # homepage section order
    globals.css           # theme tokens (Heritage Signage)
    robots.ts             # /robots.txt
    sitemap.ts            # /sitemap.xml
    opengraph-image.tsx   # generated social card
  components/site/        # Header, Hero, Services, Gallery, Reviews, Faq, Visit, …
  lib/site.ts             # all business content (edit here)
public/images/            # photography
```

---

_Built with Claude Code._
