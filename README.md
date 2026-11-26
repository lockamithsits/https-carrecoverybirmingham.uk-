# Car Recovery Birmingham — carrecoverybirmingham.uk

24/7 emergency car recovery in Birmingham. Open 24 hours, call-only CTA.
Phone: +44 7725 943641. Apex canonical: https://carrecoverybirmingham.uk/

## Stack

Next.js 16.3.8 (pinned exactly), React 19.2.8, Tailwind v4, static export
(`output: "export"`, `cacheComponents: false`). No server, no database, no forms.

## Deploy on Cloudflare Pages (Git connect — recommended)

Repo: https://github.com/lockamithsits/https-carrecoverybirmingham.uk-.git

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git →
   select the repo, branch `main`.
2. Build settings:
   - Framework preset: **Next.js (Static HTML Export)**
   - Build command: `npm run build`
   - Build output directory: `out`
   - Root directory: `/`
   - Node version: 20 (if the build fails on the default, set env var
     `NODE_VERSION=20`)
   - Environment variables: none needed.
3. Deploy. First build takes ~2 minutes.

## After deploy — custom domains + redirect

1. Pages project → Custom domains → add **carrecoverybirmingham.uk** (apex)
   and **www.carrecoverybirmingham.uk**.
2. Cloudflare dashboard → Bulk Redirects → create a redirect:
   `www.carrecoverybirmingham.uk/*` → `https://carrecoverybirmingham.uk/:splat`
   (301). Do NOT use a `_redirects` file — Bulk Redirects is the correct route.
3. Check the live site: apex returns 200, www redirects to apex, sitemap serves
   at https://carrecoverybirmingham.uk/sitemap.xml (5 URLs).

## After deploy — Google Search Console

1. GSC → add property `https://carrecoverybirmingham.uk/` → click **Verify**
   (meta tag + verification file are both in the build already).
2. Submit sitemap: `https://carrecoverybirmingham.uk/sitemap.xml`.
3. Request Indexing: home first, then services, ~10–20/day.

## Drag-drop deploy (alternative)

Zip of the `out/` directory is in the workspace
(`carrecoverybirmingham-cloudflare-2026-11-26.zip`, 86 entries — under the
1,000-file cap). Pages → Create → Pages → Upload assets → drop the zip
contents. Then do the custom-domain + Bulk Redirect + GSC steps above.

## Project layout

- `src/app/` — pages (home, about, contact, privacy, terms)
- `src/components/` — Header, Footer, MobileCallBar (call-only CTA)
- `src/lib/site.ts` — site constants (name, phone, URL)
- `public/` — favicons, OG image, llms.txt, _headers, GSC verification file
- `scripts/qa.py` — build QA (titles/metas, canonicals, banned words, sitemap)
- `INTAKE.md` — confirmed facts + open gates
- `TOPICAL-MAP.md` — curated keyword map (CORE / HOLD / EXCLUDE)

## Gates (never fill by writing)

Services list, locksmith cluster (workbook cluster — different business, held),
prices, response-time claims, reviews/ratings, Birmingham base address,
WhatsApp, photos, business email, GTM. See INTAKE.md.
