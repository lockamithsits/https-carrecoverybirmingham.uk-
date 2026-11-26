#!/usr/bin/env python3
"""QA for Car Recovery Birmingham Wave 2 build (out/ static export).
Checks titles/metas, apex canonicals, banned words, FAQ byte-match on every
FAQ page, BreadcrumbList + Service schema, sitemap completeness (33 URLs),
llms.txt, favicons/OG, built CSS utilities, and no 20+ word shared blocks
across pages (shingle scan on <main> content).
Exit 0 = all pass.
"""
import json
import re
import sys
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "out"
fails = []
passes = []

def check(name, ok, detail=""):
    (passes if ok else fails).append(f"{name} {detail}".strip())
    print(("PASS " if ok else "FAIL ") + name + (f" — {detail}" if detail else ""))

SERVICES = [
    "breakdown-recovery", "flatbed-wheel-lift-towing", "accident-recovery",
    "jump-start", "tyre-change", "fuel-delivery", "lockout",
    "motorway-recovery", "vehicle-transport", "scrap-non-runner-collection",
]
AREAS = [
    "solihull", "sutton-coldfield", "edgbaston", "erdington", "handsworth",
    "smethwick", "dudley", "walsall", "wolverhampton", "west-bromwich",
]

PAGES = {
    "index.html": ("https://carrecoverybirmingham.uk/", "Home"),
    "about/index.html": ("https://carrecoverybirmingham.uk/about/", "About"),
    "contact/index.html": ("https://carrecoverybirmingham.uk/contact/", "Contact"),
    "privacy/index.html": ("https://carrecoverybirmingham.uk/privacy/", "Privacy"),
    "terms/index.html": ("https://carrecoverybirmingham.uk/terms/", "Terms"),
    "services/index.html": ("https://carrecoverybirmingham.uk/services/", "Services hub"),
    "areas-we-cover/index.html": ("https://carrecoverybirmingham.uk/areas-we-cover/", "Areas hub"),
    "breakdown-safety-guide/index.html": ("https://carrecoverybirmingham.uk/breakdown-safety-guide/", "Safety guide"),
    "how-to-jump-start-a-car/index.html": ("https://carrecoverybirmingham.uk/how-to-jump-start-a-car/", "Guide jump-start"),
    "what-to-do-after-a-car-accident/index.html": ("https://carrecoverybirmingham.uk/what-to-do-after-a-car-accident/", "Guide accident"),
    "petrol-in-a-diesel-car/index.html": ("https://carrecoverybirmingham.uk/petrol-in-a-diesel-car/", "Guide petrol-diesel"),
    "how-to-prepare-for-safe-recovery/index.html": ("https://carrecoverybirmingham.uk/how-to-prepare-for-safe-recovery/", "Guide prepare"),
    "motorcycle-and-4x4-recovery/index.html": ("https://carrecoverybirmingham.uk/motorcycle-and-4x4-recovery/", "Guide motorcycle-4x4"),
}
for s in SERVICES:
    PAGES[f"services/{s}/index.html"] = (f"https://carrecoverybirmingham.uk/services/{s}/", f"Service {s}")
for a in AREAS:
    PAGES[f"areas/{a}/index.html"] = (f"https://carrecoverybirmingham.uk/areas/{a}/", f"Area {a}")

# Phase 2 banned sweep (visible text). Service names (towing, tyre, jump start,
# transport, accident recovery) are now legitimate — NOT banned.
BANNED = [
    r"£", r"wa\.me", r"whatsapp", r"locksmith", r"key programming",
    r"key replacement", r"key cutting", r"\bfob\b", r"within the hour",
    r"\binsured\b", r"guarantee", r"\bbest\b", r"cheapest", r"15 minute",
    r"same day", r"free quote", r"no call-out", r"\bDBS\b", r"licence",
    r"#1", r"IM Logistics", r"Manchester Breakdown",
    r"Breakdown Recovery Stockport", r"www\.carrecoverybirmingham\.uk",
]

def visible_text(html):
    vis = re.sub(r"<script.*?</script>", " ", html, flags=re.S | re.I)
    vis = re.sub(r"<style.*?</style>", " ", vis, flags=re.S | re.I)
    vis = re.sub(r"<[^>]+>", " ", vis)
    return re.sub(r"\s+", " ", vis).strip()

def main_text(html):
    m = re.search(r"<main[^>]*>(.*?)</main>", html, re.S | re.I)
    return visible_text(m.group(1)) if m else ""

def ld_jsons(html):
    out = []
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
        try:
            out.append(json.loads(m.group(1)))
        except json.JSONDecodeError:
            pass
    return out

htmls = {}
for rel, (canon, label) in PAGES.items():
    p = OUT / rel
    if not p.exists():
        check(f"{label} exists", False, rel)
        continue
    html = p.read_text(encoding="utf-8")
    htmls[label] = html
    title = re.search(r"<title>(.*?)</title>", html, re.S)
    t = title.group(1).strip() if title else ""
    check(f"{label} title 50-60", 50 <= len(t) <= 60, f"{len(t)} chars: {t!r}")
    meta = re.search(r'<meta name="description" content="([^"]*)"', html)
    d = meta.group(1) if meta else ""
    check(f"{label} meta 140-155", 140 <= len(d) <= 155, f"{len(d)} chars")
    check(f"{label} apex canonical", f'<link rel="canonical" href="{canon}"' in html, canon)
    check(f"{label} og:url apex", f'<meta property="og:url" content="{canon}"' in html)
    check(f"{label} phone present", "+44 7725 943641" in html)
    check(f"{label} 24h present", "24 hours" in html)
    check(f"{label} no <form>", "<form" not in html.lower())
    vis = visible_text(html)
    for pat in BANNED:
        if re.search(pat, vis, re.I):
            check(f"{label} banned /{pat}/ absent", False, "FOUND in visible text")
    check(f"{label} no banned words", all(not re.search(p, vis, re.I) for p in BANNED))
    # BreadcrumbList on every new page; Service schema on service pages only
    schemas = [d.get("@type") for d in ld_jsons(html)]
    if label in ("Services hub", "Areas hub", "Safety guide") or label.startswith(("Service ", "Area ")):
        check(f"{label} BreadcrumbList JSON-LD", "BreadcrumbList" in schemas)
    if label.startswith("Service "):
        check(f"{label} Service JSON-LD", "Service" in schemas)
    if not label.startswith("Service "):
        check(f"{label} no Service schema", "Service" not in schemas)

# FAQ byte-match on every page that carries an FAQPage script
faq_pages = 0
for label, html in htmls.items():
    for data in ld_jsons(html):
        if data.get("@type") == "FAQPage":
            faq_pages += 1
            ents = data.get("mainEntity", [])
            ok = 3 <= len(ents) <= 4 and all(
                q["name"] in html and q["acceptedAnswer"]["text"] in html
                for q in ents
            )
            check(f"{label} FAQ JSON-LD byte-matches visible text ({len(ents)} Q&As)", ok)
            break
check("FAQ pages found (home + 10 services + 10 areas + 6 guides = 27)", faq_pages == 27, str(faq_pages))

# Home AutomotiveBusiness JSON-LD (layout)
home = htmls.get("Home", "")
check("Home AutomotiveBusiness JSON-LD present", bool(re.search(r'"@type":\s*"AutomotiveBusiness"', home)))
check("JSON-LD no address/geo/rating", all(
    s not in home for s in ['"address"', '"geo"', '"aggregateRating"', '"review"', '"priceRange"']
))
check("JSON-LD telephone +447725943641", '"+447725943641"' in home)
check("JSON-LD areaServed Birmingham", '"Birmingham"' in home)

# Sitemap completeness vs the page list
sm = (OUT / "sitemap.xml").read_text(encoding="utf-8") if (OUT / "sitemap.xml").exists() else ""
locs = re.findall(r"<loc>([^<]+)</loc>", sm)
expected = sorted(c for c, _ in PAGES.values())
check("Sitemap = 33 URLs, all apex", len(locs) == 33 and all(l.startswith("https://carrecoverybirmingham.uk/") for l in locs), f"{len(locs)} URLs")
check("Sitemap covers every page", sorted(locs) == expected,
      f"missing: {sorted(set(expected) - set(locs))} extra: {sorted(set(locs) - set(expected))}")
rb = (OUT / "robots.txt").read_text(encoding="utf-8") if (OUT / "robots.txt").exists() else ""
check("robots.txt allows all + apex sitemap", "Allow: /" in rb and "https://carrecoverybirmingham.uk/sitemap.xml" in rb)
man = (OUT / "manifest.webmanifest").read_text(encoding="utf-8") if (OUT / "manifest.webmanifest").exists() else ""
check("manifest.webmanifest present + name", '"name": "Car Recovery Birmingham"' in man or '"name":"Car Recovery Birmingham"' in man)

# llms.txt lists every page
llms = (OUT / "llms.txt").read_text(encoding="utf-8") if (OUT / "llms.txt").exists() else ""
check("llms.txt lists all 33 URLs", all(c in llms for c in expected),
      f"missing: {[c for c in expected if c not in llms]}")

# Static assets
for f in ["favicon.ico", "favicon-16x16.png", "favicon-32x32.png", "apple-touch-icon.png",
          "android-chrome-192x192.png", "android-chrome-512x512.png", "og-image.jpg",
          "llms.txt", "_headers"]:
    check(f"public/{f} in out/", (OUT / f).exists())
og = OUT / "og-image.jpg"
if og.exists():
    from PIL import Image
    im = Image.open(og)
    check("og-image 1200x630", im.size == (1200, 630), str(im.size))

# Built CSS actually contains utilities (Tailwind v4 trap)
css_files = list((OUT / "_next" / "static").rglob("*.css"))
css_ok = False
if css_files:
    css = css_files[0].read_text(encoding="utf-8", errors="ignore")
    css_ok = (".flex" in css and ".bg-navy" in css and ".bg-safety" in css and len(css) > 5000)
check("Built CSS contains utilities (flex, bg-navy, bg-safety)", css_ok,
      f"{len(css_files)} css file(s)" + (f", {len(css)} bytes" if css_files else ""))

# No www anywhere in output
www_hits = []
for f in OUT.rglob("*.html"):
    if "www.carrecoverybirmingham.uk" in f.read_text(encoding="utf-8", errors="ignore"):
        www_hits.append(str(f.relative_to(OUT)))
check("No www subdomain in output HTML", not www_hits, str(www_hits))

# 20-word shingle scan on <main> content across all pages
def words(text):
    return [w.strip(".,;:!?()[]{}\"'").lower() for w in text.split() if w.strip(".,;:!?()[]{}\"'")]

shingle_pages = {}
for label, html in htmls.items():
    ws = words(main_text(html))
    for i in range(len(ws) - 19):
        sh = tuple(ws[i:i + 20])
        shingle_pages.setdefault(sh, set()).add(label)
shared = {s: ps for s, ps in shingle_pages.items() if len(ps) > 1}
for s, ps in sorted(shared.items())[:10]:
    check("shingle " + " ".join(s[:12]) + "…", False, "shared by: " + ", ".join(sorted(ps)))
check("No 20+ word shared blocks across pages (shingle scan on <main>)", not shared,
      f"{len(shared)} shared shingle(s)" if shared else "0 shared")

print(f"\n{len(passes)} PASS, {len(fails)} FAIL")
if fails:
    print("FAILURES:")
    for f in fails:
        print(" -", f)
    sys.exit(1)
