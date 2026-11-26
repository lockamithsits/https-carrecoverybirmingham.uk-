#!/usr/bin/env python3
"""QA for Car Recovery Birmingham v1 build (out/ static export).
Checks titles/metas, apex canonicals, banned words, FAQ byte-match,
sitemap, favicons/OG, and that the built CSS actually contains utilities.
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

PAGES = {
    "index.html": ("https://carrecoverybirmingham.uk/", "Home"),
    "about/index.html": ("https://carrecoverybirmingham.uk/about/", "About"),
    "contact/index.html": ("https://carrecoverybirmingham.uk/contact/", "Contact"),
    "privacy/index.html": ("https://carrecoverybirmingham.uk/privacy/", "Privacy"),
    "terms/index.html": ("https://carrecoverybirmingham.uk/terms/", "Terms"),
}

BANNED = [
    r"£", r"wa\.me", r"whatsapp", r"locksmith", r"cheapest", r"guarantee",
    r"within the hour", r"15 minute", r"same day", r"free quote",
    r"no call-out", r"\btowing\b", r"jump start", r"\btyre\b", r"wrong fuel",
    r"\btransport\b", r"accident recovery", r"\bhgv\b", r"\bvan\b",
    r"best car recovery", r"#1", r"IM Logistics", r"Manchester Breakdown",
    r"Breakdown Recovery Stockport",
]

for rel, (canon, label) in PAGES.items():
    p = OUT / rel
    if not p.exists():
        check(f"{label} exists", False, rel)
        continue
    html = p.read_text(encoding="utf-8")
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
    # visible text = strip tags/scripts/styles
    vis = re.sub(r"<script.*?</script>", " ", html, flags=re.S | re.I)
    vis = re.sub(r"<style.*?</style>", " ", vis, flags=re.S | re.I)
    vis = re.sub(r"<[^>]+>", " ", vis)
    vis = re.sub(r"\s+", " ", vis)
    for pat in BANNED:
        if re.search(pat, vis, re.I):
            check(f"{label} banned /{pat}/ absent", False, "FOUND in visible text")
    check(f"{label} no banned words", all(not re.search(p, vis, re.I) for p in BANNED))

# FAQ byte-match on home (find the FAQPage script among all ld+json scripts)
home = (OUT / "index.html").read_text(encoding="utf-8")
faq_ok = False
for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', home, re.S):
    try:
        data = json.loads(m.group(1))
    except json.JSONDecodeError:
        continue
    if data.get("@type") == "FAQPage" and len(data.get("mainEntity", [])) == 4:
        faq_ok = all(
            q["name"] in home and q["acceptedAnswer"]["text"] in home
            for q in data["mainEntity"]
        )
        break
check("Home FAQ JSON-LD byte-matches visible text (4 Q&As)", faq_ok)

# Business JSON-LD on home (layout)
m2 = re.search(r'"@type":\s*"AutomotiveBusiness"', home)
check("Home AutomotiveBusiness JSON-LD present", bool(m2))
check("JSON-LD no address/geo/rating", all(
    s not in home for s in ['"address"', '"geo"', '"aggregateRating"', '"review"', '"priceRange"']
))
check("JSON-LD telephone +447725943641", '"+447725943641"' in home)
check("JSON-LD areaServed Birmingham", '"Birmingham"' in home)

# Sitemap / robots / manifest
sm = (OUT / "sitemap.xml").read_text(encoding="utf-8") if (OUT / "sitemap.xml").exists() else ""
locs = re.findall(r"<loc>([^<]+)</loc>", sm)
check("Sitemap = 5 URLs, all apex", len(locs) == 5 and all(l.startswith("https://carrecoverybirmingham.uk/") for l in locs), str(locs))
rb = (OUT / "robots.txt").read_text(encoding="utf-8") if (OUT / "robots.txt").exists() else ""
check("robots.txt allows all + apex sitemap", "Allow: /" in rb and "https://carrecoverybirmingham.uk/sitemap.xml" in rb)
man = (OUT / "manifest.webmanifest").read_text(encoding="utf-8") if (OUT / "manifest.webmanifest").exists() else ""
check("manifest.webmanifest present + name", '"name": "Car Recovery Birmingham"' in man or '"name":"Car Recovery Birmingham"' in man)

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

print(f"\n{len(passes)} PASS, {len(fails)} FAIL")
if fails:
    print("FAILURES:")
    for f in fails:
        print(" -", f)
    sys.exit(1)
