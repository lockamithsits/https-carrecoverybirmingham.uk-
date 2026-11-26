# PHASE 1 AUDIT — Car Recovery Birmingham (v1 core @ 4406b33)

Audited 2026-11-26 against the owner's rebuild brief (Phases 1–9). v1 core:
5 pages (home, about, contact, privacy, terms), static export, build green,
QA 60/0. No service pages, no area pages, no GBP, no reviews — by design
(gated on his word until the brief landed).

## What is already good
- Light and fast by construction: home HTML 34 KB, out/ 1.4 MB total, no
  client JS beyond the framework, no popups, no autoplay.
- Titles 50–60, metas 140–155, apex canonicals, sitemap 5 URLs, robots
  allows all + sitemap, llms.txt present, _headers with security headers,
  favicons + OG image, AutomotiveBusiness + FAQPage JSON-LD byte-matching.
- Zero invented facts: no services named, no prices, no reviews, no
  response-time claims, no address. llms.txt correctly says phone-only.
- Mobile-first conversion: hero tap-to-call, CSS-only mobile call bar,
  3-step "what happens when you call".

## HIGH — fix/build first (Phase 2)
1. **No service pages** — 0 of 10 confirmed services have a page
   (breakdown recovery, flatbed + wheel-lift towing, accident recovery,
   jump start, tyre change, fuel delivery, lockout, motorway recovery,
   vehicle transport, scrap/non-runner collection). Home does not name them.
   Biggest ranking + conversion gap. → Phase 2 (services now CONFIRMED).
2. **No area pages** — 0 of 11 confirmed areas (Birmingham hub + Solihull,
   Sutton Coldfield, Edgbaston, Erdington, Handsworth, Smethwick, Dudley,
   Walsall, Wolverhampton, West Bromwich). Local SEO gap. → Phase 2.
3. **No GBP, no citations, no reviews** — local SEO entirely unbuilt. No GBP
   listing supplied, no reviews, no geo (no address). → NEEDED FROM OWNER.
4. **No pricing transparency** — price approach blank in the brief; no cost
   guide ("how much does car recovery cost UK" is a named target keyword).
   → NEEDED FROM OWNER (gated, never invent).
5. **No trust proof** — no insurance, licence, DBS, training, fleet photos
   or reviews anywhere. Brief lists them as [add]. → NEEDED FROM OWNER.
6. **No WhatsApp / form / share-location** — the brief wants them; the CTA
   lock is CALL (confirmed 2026-11-26). CONDITIONAL — his word needed
   before adding either. Do not build on the brief alone.

## MEDIUM
7. Schema is minimal — AutomotiveBusiness + FAQPage only. No BreadcrumbList,
   no Service schema per service, no HowTo. → Phase 2 (with service pages).
8. No safety guide — "What to do if you break down" (motorway vs city) is
   named high-value content in the brief. → Phase 2.
9. No competitor gap analysis — competitor URLs blank in the brief.
   → NEEDED FROM OWNER (3–5 URLs).
10. llms.txt is thin — 5 pages only; needs the full page map once Phase 2
    lands. → Phase 2.
11. No dark mode — brief asks light + dark; site is light-only. Design
    decision for Phase 2 (light-only is defensible for an emergency site).
12. No logo — "CR" monogram favicon/OG only; brief wants 3 logo concepts +
    SVG/PNG variants. → Phase 9 (separate brand deliverable).
13. FAQ is thin — 4 generic Q&As; brief wants a FAQ hub from real customer
    questions. → Phase 2 (per-page FAQs) + real questions from owner.
14. No author/reviewer bylines, no "last updated" dates — E-E-A-T gap.
    → Phase 4 (needs real people + dates from owner).

## LOW
15. No geo coordinates in schema — correctly absent (no address). Gated.
16. No hreflang — not needed (en-GB only).
17. Home H1 is brand-only ("Car Recovery Birmingham"); the title tag carries
    service + city, but the H1 itself does not. Minor — revisit in Phase 2.
18. PageSpeed/Lighthouse not run — no Chromium on this VM. Unverified, not a
    failure; run PSI on the live URL after deploy.

## Out of scope for this audit
- The brief's "MY SITE DATA" section was empty — the site data used is the
  workbook + v1 build + his confirmed facts (see INTAKE.md).
- Business inputs blank in the brief: legal name, founded, owner/driver
  names, WhatsApp, email, address, price approach, competitors. All listed
  under NEEDED FROM OWNER in INTAKE.md.
