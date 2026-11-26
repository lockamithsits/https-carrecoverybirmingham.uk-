# TOPICAL MAP — Car Recovery Birmingham

Source: his workbook `car-recovery-birmingham_pages_2026-11-26.xlsx`
(658 keywords, ~80 clusters) + his rebuild brief 2026-11-26 (Phases 1–9).
A workbook cluster is a proposal, not a validated page — CORE builds only on
services he confirms; HOLD waits for his word; EXCLUDE never builds.

## CONFIRMED — services (brief 2026-11-26) → Phase 2 build
10 service pages under /services/<slug>/ + hub /services/:
- breakdown-recovery — Breakdown Recovery
- flatbed-wheel-lift-towing — Flatbed and Wheel-Lift Towing
- accident-recovery — Accident Recovery
- jump-start — Jump Start (flat battery; "jump starter" kw is a product —
  the page is the service, never the product)
- tyre-change — Tyre Change (puncture / tyre fitting as a recovery service)
- fuel-delivery — Fuel Delivery (wrong fuel / out of fuel)
- lockout — Vehicle Lockout (roadside entry assistance ONLY — no key
  replacement, programming, fob repair; that is the locksmith cluster)
- motorway-recovery — Motorway Recovery (M6 / M5 / M42)
- vehicle-transport — Vehicle Transport
- scrap-non-runner-collection — Scrap / Non-Runner Collection

## CONFIRMED — areas (brief 2026-11-26) → Phase 2 build
11 areas. Hub /areas-we-cover/ listing all 11; one page each under
/areas/<slug>/ for the 10 outside Birmingham (home covers Birmingham):
- solihull, sutton-coldfield, edgbaston, erdington, handsworth, smethwick,
  dudley, walsall, wolverhampton, west-bromwich.
- Each area page: UNIQUE local content with real place facts only (roads,
  motorways, landmarks from the brief's entity list). NO invented drive
  times, NO invented "typical issues", NO prices. 3–4 area FAQs each.

## Phase 2 also builds
- Safety guide /breakdown-safety-guide/ — "What to do if you break down"
  (motorway vs city; Highway Code-based, cite Gov.uk / Highway Code links;
  general safety advice only, no invented stats).
- Per-page FAQs (3–4, byte-matching FAQPage JSON-LD), BreadcrumbList +
  Service schema on service pages, internal link map (hub↔spoke, 2–4
  siblings per page), sitemap + llms.txt updated to the full page list.
- Home H1 revisit (brief: H1 with service + city, not brand-only).

## HOLD — needs his word
- Breakdown cover pages (fleet / multi-vehicle / european van breakdown
  cover): insurance product, not a recovery service.
- Cost pages ("automobile transport cost" pillar vol 24,430; "how much to tow
  a car"; "how much does car recovery cost UK"): need real prices — gated.
- Guides ("how to jump start a car", "what to do after a car accident",
  "what happens if you put petrol in a diesel car"): legit informational,
  lower priority than money pages.
- Recovery Coventry (workbook pillar): area scope NOT confirmed — Coventry
  is not in the brief's area list. Hold.
- WhatsApp / request form / share-location: CTA lock is CALL; brief implies
  them — his explicit word needed before building either.
- Logo concepts (Phase 9), GBP + citations (Phase 6), link maps (Phase 7),
  90-day roadmap (deliverable 12): separate work, after Phase 2.

## EXCLUDE — off-topic, never build
- Locksmith cluster (74 kws, seed "car locksmith": car key replacement near
  me vol 27,820; auto locksmith near me vol 20,490; car key programming;
  key repair; key fob repair; car door lock repair; 24 hour locksmith):
  DIFFERENT business — his locksmith brands already cover it. ("Lockout"
  the recovery service is confirmed; key work is not.)
- Tyre retail (find tyre size, tyre comparison, pay monthly tyres, next day
  tyres, national tyres locations, mid range tyres, used tyres near me).
- Wrong-city pages (mobile tyre fitting nottingham / leicester).
- Product / for-sale (covered car transporter for sale; "jump starter" as a
  product page).
- Shipping (international car shipping, car transport france to uk).
