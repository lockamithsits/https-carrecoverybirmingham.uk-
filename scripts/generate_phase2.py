#!/usr/bin/env python3
"""Generate Phase 2 pages for Car Recovery Birmingham from scripts/phase2_content.py.
Writes shared components, 10 service pages, 10 area pages, 2 hubs, the safety
guide; rewrites lib/site.ts, sitemap.ts and llms.txt. Run validate() first.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import phase2_content as C

BASE = "https://carrecoverybirmingham.uk"


def esc(s):
    return s.replace("\\", "\\\\").replace('"', '\\"').replace("\n", " ")


def ts_str(s):
    return '"' + esc(s) + '"'


def faq_ts(faqs):
    items = ",\n    ".join(
        '{ question: %s, answer: %s }' % (ts_str(q), ts_str(a)) for q, a in faqs
    )
    return "const FAQS = [\n    " + items + ",\n];"


def breadcrumb(items):
    els = ",\n    ".join(
        '{ "@type": "ListItem", position: %d, name: %s, item: %s }'
        % (i + 1, ts_str(name), ts_str(url)) for i, (name, url) in enumerate(items)
    )
    return (
        'const breadcrumbJsonLd = {\n  "@context": "https://schema.org",\n'
        '  "@type": "BreadcrumbList",\n  itemListElement: [\n    ' + els + "\n  ],\n};"
    )


def service_schema(s):
    url = f"{BASE}/services/{s['slug']}/"
    return (
        'const serviceJsonLd = {\n  "@context": "https://schema.org",\n'
        '  "@type": "Service",\n'
        f'  name: {ts_str(s["name"])},\n'
        f'  serviceType: {ts_str(s["name"])},\n'
        f'  url: {ts_str(url)},\n'
        '  provider: {\n    "@type": "AutomotiveBusiness",\n'
        f'    "@id": {ts_str(BASE + "/#business")},\n'
        f'    name: {ts_str("Car Recovery Birmingham")},\n'
        '    telephone: "+447725943641",\n  },\n'
        '  areaServed: { "@type": "City", name: "Birmingham" },\n};'
    )


def related_links(links):
    items = ",\n    ".join(
        '{ href: %s, label: %s }' % (ts_str(h), ts_str(l)) for h, l in links
    )
    return "const RELATED = [\n    " + items + ",\n];"


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")
    print("wrote", path.relative_to(ROOT))


# ---------- shared components ----------
write(ROOT / "src/components/PageSections.tsx", '''import Link from "next/link";
import { SITE } from "@/lib/site";

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="text-sm font-semibold tracking-wide text-orange-300">{eyebrow}</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-200">{intro}</p>
        <p className="mt-8">
          <a
            href={SITE.phoneHref}
            className="inline-block rounded-full bg-safety px-8 py-4 text-lg font-bold text-white hover:bg-safety-dark"
          >
            Call {SITE.phoneDisplay} Now
          </a>
        </p>
      </div>
    </section>
  );
}

export function Section({ heading, children, tone = "white" }: { heading: string; children: React.ReactNode; tone?: "white" | "grey" }) {
  const bg = tone === "grey" ? "bg-slate-50" : "bg-white";
  return (
    <section className={bg}>
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{heading}</h2>
        <div className="mt-6 space-y-4 leading-relaxed text-slate-700">{children}</div>
      </div>
    </section>
  );
}

export function Steps({ heading, steps }: { heading: string; steps: [string, string][] }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{heading}</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-3">
          {steps.map(([t, x], i) => (
            <li key={t} className="rounded-xl border border-slate-200 p-6">
              <p className="text-3xl font-bold text-safety">{i + 1}</p>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">{t}</h3>
              <p className="mt-2 text-slate-700">{x}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export type Faq = { question: string; answer: string };

export function FaqSection({ faqs, heading = "Frequently asked questions" }: { faqs: Faq[]; heading?: string }) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{heading}</h2>
          <div className="mt-8 space-y-6">
            {faqs.map((f) => (
              <div key={f.question} className="border-b border-slate-200 pb-6 last:border-0">
                <h3 className="text-lg font-semibold text-slate-900">{f.question}</h3>
                <p className="mt-2 leading-relaxed text-slate-700">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function CallCta({ heading, text }: { heading: string; text: string }) {
  return (
    <section className="bg-safety text-white">
      <div className="mx-auto max-w-5xl px-4 py-14 text-center sm:px-6">
        <h2 className="text-2xl font-bold sm:text-3xl">{heading}</h2>
        <p className="mx-auto mt-3 max-w-xl text-lg text-orange-50">{text}</p>
        <p className="mt-8">
          <a
            href={SITE.phoneHref}
            className="inline-block rounded-full bg-navy px-8 py-4 text-lg font-bold text-white hover:bg-navy-light"
          >
            Call {SITE.phoneDisplay}
          </a>
        </p>
      </div>
    </section>
  );
}

export function RelatedLinks({ heading, links }: { heading: string; links: { href: string; label: string }[] }) {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{heading}</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {links.map((l) => (
            <li key={l.href} className="rounded-xl border border-slate-200 bg-white p-5">
              <Link href={l.href} className="font-semibold text-safety-dark hover:underline">
                {l.label} &rarr;
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
''')

# ---------- service pages ----------
SERVICES = C.SERVICES
AREAS = C.AREAS
for i, s in enumerate(SERVICES):
    url = f"{BASE}/services/{s['slug']}/"
    rel = [
        (f"/services/{SERVICES[(i + 1) % 10]['slug']}/", SERVICES[(i + 1) % 10]["name"]),
        (f"/services/{SERVICES[(i + 2) % 10]['slug']}/", SERVICES[(i + 2) % 10]["name"]),
        (f"/services/{SERVICES[(i + 3) % 10]['slug']}/", SERVICES[(i + 3) % 10]["name"]),
        ("/areas-we-cover/", "Car recovery in your area"),
    ]
    steps_ts = ",\n    ".join(
        '[%s, %s]' % (ts_str(t), ts_str(x)) for t, x in s["steps"]
    )
    about_ts = "\n".join(f'        <p>{esc(p)}</p>' for p in s["about"])
    page = f'''import type {{ Metadata }} from "next";
import {{ PageHero, Section, Steps, FaqSection, CallCta, RelatedLinks }} from "@/components/PageSections";

export const metadata: Metadata = {{
  title: {ts_str(s["title"])},
  description: {ts_str(s["meta"])},
  alternates: {{ canonical: {ts_str(url)} }},
  openGraph: {{ url: {ts_str(url)} }},
}};

{faq_ts(s["faqs"])}

{breadcrumb([("Home", BASE + "/"), ("Services", BASE + "/services/"), (s["name"], url)])}

{service_schema(s)}

const STEPS: [string, string][] = [
    {steps_ts},
];

{related_links(rel)}

export default function Page() {{
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{{{ __html: JSON.stringify(breadcrumbJsonLd) }}}}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{{{ __html: JSON.stringify(serviceJsonLd) }}}}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title={ts_str(s["h1"])} intro={ts_str(s["intro"])} />
      <Section heading={ts_str(s["about_heading"])}>
{about_ts}
      </Section>
      <Steps heading={ts_str(s["steps_heading"])} steps={{STEPS}} />
      <Section heading="Vehicles we recover" tone="grey">
        <p>{esc(s["vehicles"])}</p>
        <p>
          If your vehicle needs {esc(s["name"].lower())} in Birmingham, call{" "}
          <a href="tel:+447725943641" className="font-semibold text-safety-dark hover:underline">
            07725 943641
          </a>{" "}
          and tell us what has happened to it.
        </p>
      </Section>
      <FaqSection faqs={{FAQS}} heading={ts_str("Questions about " + s["name"].lower())} />
      <RelatedLinks heading="Related car recovery services" links={{RELATED}} />
      <CallCta heading={ts_str("Need " + s["name"].lower() + " now?")} text={ts_str("Call us now for " + s["name"].lower() + " in Birmingham. We are open 24 hours a day, every day.")} />
    </>
  );
}}
'''
    write(ROOT / f"src/app/services/{s['slug']}/page.tsx", page)

# ---------- services hub ----------
hub = C.SERVICES_HUB
hub_links = [(f"/services/{s['slug']}/", s["name"]) for s in SERVICES]
hub_links.append(("/areas-we-cover/", "Car recovery in your area"))
hub_links.append(("/breakdown-safety-guide/", "What to do if your car breaks down"))
hub_sections = "\n".join(
    f'        <h3 className="mt-8 text-xl font-bold text-slate-900 first:mt-0">{esc(h)}</h3>\n        <p className="mt-2">{esc(p)}</p>'
    for h, p in hub["sections"]
)
write(ROOT / "src/app/services/page.tsx", f'''import type {{ Metadata }} from "next";
import {{ PageHero, Section, RelatedLinks, CallCta }} from "@/components/PageSections";

export const metadata: Metadata = {{
  title: {ts_str(hub["title"])},
  description: {ts_str(hub["meta"])},
  alternates: {{ canonical: {ts_str(BASE + "/services/")} }},
  openGraph: {{ url: {ts_str(BASE + "/services/")} }},
}};

{breadcrumb([("Home", BASE + "/"), ("Services", BASE + "/services/")])}

{related_links(hub_links)}

export default function Page() {{
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{{{ __html: JSON.stringify(breadcrumbJsonLd) }}}}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title={ts_str(hub["h1"])} intro={ts_str(hub["intro"])} />
      <Section heading="Our recovery services">
{hub_sections}
      </Section>
      <RelatedLinks heading="All services" links={{RELATED}} />
      <CallCta heading="Not sure which service you need?" text="Call us and tell us what has happened to your car. We will work out what help it needs." />
    </>
  );
}}
''')

# ---------- area pages ----------
for i, a in enumerate(AREAS):
    url = f"{BASE}/areas/{a['slug']}/"
    rel = [
        (f"/areas/{AREAS[(i + 1) % 10]['slug']}/", f"Car Recovery in {AREAS[(i + 1) % 10]['name']}"),
        (f"/areas/{AREAS[(i + 2) % 10]['slug']}/", f"Car Recovery in {AREAS[(i + 2) % 10]['name']}"),
        (f"/areas/{AREAS[(i + 3) % 10]['slug']}/", f"Car Recovery in {AREAS[(i + 3) % 10]['name']}"),
        (f"/services/{SERVICES[i % 10]['slug']}/", SERVICES[i % 10]["name"]),
    ]
    local_ts = "\n".join(f'        <p>{esc(p)}</p>' for p in a["local"])
    page = f'''import type {{ Metadata }} from "next";
import {{ PageHero, Section, FaqSection, CallCta, RelatedLinks }} from "@/components/PageSections";

export const metadata: Metadata = {{
  title: {ts_str(a["title"])},
  description: {ts_str(a["meta"])},
  alternates: {{ canonical: {ts_str(url)} }},
  openGraph: {{ url: {ts_str(url)} }},
}};

{faq_ts(a["faqs"])}

{breadcrumb([("Home", BASE + "/"), ("Areas We Cover", BASE + "/areas-we-cover/"), (a["name"], url)])}

{related_links(rel)}

export default function Page() {{
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{{{ __html: JSON.stringify(breadcrumbJsonLd) }}}}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title={ts_str(a["h1"])} intro={ts_str(a["intro"])} />
      <Section heading={ts_str(a["local_heading"])}>
{local_ts}
      </Section>
      <Section heading={ts_str(a["breakdown_heading"])} tone="grey">
        <p>{esc(a["breakdown"])}</p>
        <p>
          {esc(a["name"])} drivers can read our{" "}
          <a href="/breakdown-safety-guide/" className="font-semibold text-safety-dark hover:underline">
            breakdown safety guide
          </a>
          .
        </p>
      </Section>
      <FaqSection faqs={{FAQS}} heading={ts_str("Questions about car recovery in " + a["name"])} />
      <RelatedLinks heading="More car recovery near Birmingham" links={{RELATED}} />
      <CallCta heading={ts_str("Broken down in " + a["name"] + "?")} text={ts_str("Call us now for car recovery in " + a["name"] + ". We are open 24 hours a day, every day.")} />
    </>
  );
}}
'''
    write(ROOT / f"src/app/areas/{a['slug']}/page.tsx", page)

# ---------- areas hub ----------
ahub = C.AREAS_HUB
ahub_links = [(f"/areas/{a['slug']}/", a['name']) for a in AREAS]
ahub_links.append(("/services/", "Car recovery services in Birmingham"))
ahub_links.append(("/breakdown-safety-guide/", "What to do if your car breaks down"))
ahub_sections = "\n".join(
    f'        <h3 className="mt-8 text-xl font-bold text-slate-900 first:mt-0">{esc(h)}</h3>\n        <p className="mt-2">{esc(p)}</p>'
    for h, p in ahub["sections"]
)
write(ROOT / "src/app/areas-we-cover/page.tsx", f'''import type {{ Metadata }} from "next";
import {{ PageHero, Section, RelatedLinks, CallCta }} from "@/components/PageSections";

export const metadata: Metadata = {{
  title: {ts_str(ahub["title"])},
  description: {ts_str(ahub["meta"])},
  alternates: {{ canonical: {ts_str(BASE + "/areas-we-cover/")} }},
  openGraph: {{ url: {ts_str(BASE + "/areas-we-cover/")} }},
}};

{breadcrumb([("Home", BASE + "/"), ("Areas We Cover", BASE + "/areas-we-cover/")])}

{related_links(ahub_links)}

export default function Page() {{
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{{{ __html: JSON.stringify(breadcrumbJsonLd) }}}}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title={ts_str(ahub["h1"])} intro={ts_str(ahub["intro"])} />
      <Section heading="Where we arrange recovery">
{ahub_sections}
      </Section>
      <RelatedLinks heading="All areas" links={{RELATED}} />
      <CallCta heading="Broken down now?" text="Call us now. We are open 24 hours a day, every day, for recovery help in your area." />
    </>
  );
}}
''')

# ---------- safety guide ----------
g = C.SAFETY_GUIDE
gurl = f"{BASE}/breakdown-safety-guide/"
g_motor = "\n".join(f'        <p>{esc(p)}</p>' for p in g["motorway"])
g_city = "\n".join(f'        <p>{esc(p)}</p>' for p in g["city"])
g_check = "\n".join(f'          <li>{esc(c)}</li>' for c in g["checklist"])
g_rel = [
    ("/services/breakdown-recovery/", "Breakdown Recovery"),
    ("/services/motorway-recovery/", "Motorway Recovery"),
    ("/services/accident-recovery/", "Accident Recovery"),
    ("/areas-we-cover/", "Car recovery in your area"),
]
write(ROOT / "src/app/breakdown-safety-guide/page.tsx", f'''import type {{ Metadata }} from "next";
import {{ PageHero, Section, FaqSection, CallCta, RelatedLinks }} from "@/components/PageSections";

export const metadata: Metadata = {{
  title: {ts_str(g["title"])},
  description: {ts_str(g["meta"])},
  alternates: {{ canonical: {ts_str(gurl)} }},
  openGraph: {{ url: {ts_str(gurl)} }},
}};

{faq_ts(g["faqs"])}

{breadcrumb([("Home", BASE + "/"), ("Breakdown Safety Guide", gurl)])}

{related_links(g_rel)}

export default function Page() {{
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{{{ __html: JSON.stringify(breadcrumbJsonLd) }}}}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title={ts_str(g["h1"])} intro={ts_str(g["intro"])} />
      <Section heading={ts_str(g["motorway_heading"])}>
{g_motor}
      </Section>
      <Section heading={ts_str(g["city_heading"])} tone="grey">
{g_city}
      </Section>
      <Section heading={ts_str(g["checklist_heading"])}>
        <ul className="list-disc space-y-2 pl-5">
{g_check}
        </ul>
        <p>
          This guide follows the advice in{" "}
          <a
            href="https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287"
            target="_blank"
            rel="noopener"
            className="font-semibold text-safety-dark hover:underline"
          >
            the Highway Code on breakdowns and incidents (rules 274 to 287)
          </a>
          .
        </p>
      </Section>
      <FaqSection faqs={{FAQS}} heading="Questions about breaking down" />
      <RelatedLinks heading="Recovery help" links={{RELATED}} />
      <CallCta heading="Broken down now?" text="Call us now for help. We are open 24 hours a day, every day." />
    </>
  );
}}
''')

# ---------- lib/site.ts ----------
svc_entries = ",\n  ".join(
    '{ slug: %s, name: %s, href: %s }' % (ts_str(s["slug"]), ts_str(s["name"]), ts_str(f"/services/{s['slug']}/"))
    for s in SERVICES
)
area_entries = ",\n  ".join(
    '{ slug: %s, name: %s, href: %s }' % (ts_str(a["slug"]), ts_str(a["name"]), ts_str(f"/areas/{a['slug']}/"))
    for a in AREAS
)
write(ROOT / "src/lib/site.ts", f'''// Shared site facts — confirmed by the owner 2026-11-26 (see INTAKE.md).
// Everything here is a confirmed fact. Anything unconfirmed is a gate, not a fact.
// No address, no email, no reviews, no prices. Services + areas confirmed
// via the owner brief 2026-11-26 (see TOPICAL-MAP.md).

export const SITE = {{
  name: "Car Recovery Birmingham",
  shortName: "Car Recovery Birmingham",
  category: "Car Recovery",
  url: "https://carrecoverybirmingham.uk",
  phoneDisplay: "+44 7725 943641",
  phoneShort: "07725 943641",
  phoneHref: "tel:+447725943641",
  area: "Birmingham",
}} as const;

export const SERVICES = [
  {svc_entries},
] as const;

export const AREAS = [
  {area_entries},
] as const;

export const NAV_LINKS = [
  {{ href: "/", label: "Home" }},
  {{ href: "/services/", label: "Services" }},
  {{ href: "/areas-we-cover/", label: "Areas" }},
  {{ href: "/about/", label: "About" }},
  {{ href: "/contact/", label: "Contact" }},
] as const;

export const FOOTER_LINKS = [
  {{ href: "/", label: "Home" }},
  {{ href: "/services/", label: "Services" }},
  {{ href: "/areas-we-cover/", label: "Areas We Cover" }},
  {{ href: "/breakdown-safety-guide/", label: "Breakdown Safety Guide" }},
  {{ href: "/about/", label: "About" }},
  {{ href: "/contact/", label: "Contact" }},
  {{ href: "/privacy/", label: "Privacy Policy" }},
  {{ href: "/terms/", label: "Terms of Use" }},
] as const;
''')

# ---------- sitemap.ts ----------
urls = ["", "/about/", "/contact/", "/privacy/", "/terms/",
        "/services/"] + [f"/services/{s['slug']}/" for s in SERVICES] + \
       ["/areas-we-cover/"] + [f"/areas/{a['slug']}/" for a in AREAS] + \
       ["/breakdown-safety-guide/"]
entries = ",\n    ".join(
    '{ url: `${BASE}%s`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 }' % u
    for u in urls
)
# home gets priority 1
entries = entries.replace(
    '{ url: `${BASE}`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 }',
    '{ url: `${BASE}/`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 1 }',
)
write(ROOT / "src/app/sitemap.ts", f'''import type {{ MetadataRoute }} from "next";

export const dynamic = "force-static";

const BASE = "https://carrecoverybirmingham.uk";
const LAST_MODIFIED = new Date("2026-11-26");

export default function sitemap(): MetadataRoute.Sitemap {{
  return [
    {entries},
  ];
}}
''')

# ---------- llms.txt ----------
lines = [
    "# Car Recovery Birmingham — llms.txt",
    "",
    "> Car Recovery Birmingham is a car recovery service in Birmingham, open 24 hours a day, every day.",
    "> Call +44 7725 943641. There is no online form — car recovery is arranged by phone only.",
    "",
    "## Business facts",
    "",
    "- Name: Car Recovery Birmingham",
    "- Category: Car Recovery",
    "- Area: Birmingham, United Kingdom",
    "- Phone: +44 7725 943641",
    "- Website: https://carrecoverybirmingham.uk/",
    "- Opening hours: Open 24 hours, every day",
    "- Services: breakdown recovery, flatbed and wheel-lift towing, accident recovery, jump start, tyre change, fuel delivery, lockout, motorway recovery, vehicle transport, scrap/non-runner collection",
    "- Areas: Birmingham, Solihull, Sutton Coldfield, Edgbaston, Erdington, Handsworth, Smethwick, Dudley, Walsall, Wolverhampton, West Bromwich",
    "- Vehicles: cars, vans, motorbikes, EVs/hybrids",
    "",
    "## Pages",
    "",
    f"- Home: {BASE}/",
    f"- Services: {BASE}/services/",
]
lines += [f"- {s['name']}: {BASE}/services/{s['slug']}/" for s in SERVICES]
lines += [f"- Areas We Cover: {BASE}/areas-we-cover/"]
lines += [f"- Car Recovery in {a['name']}: {BASE}/areas/{a['slug']}/" for a in AREAS]
lines += [
    f"- Breakdown Safety Guide: {BASE}/breakdown-safety-guide/",
    f"- About: {BASE}/about/",
    f"- Contact: {BASE}/contact/",
    f"- Privacy Policy: {BASE}/privacy/",
    f"- Terms of Use: {BASE}/terms/",
    f"- Sitemap: {BASE}/sitemap.xml",
    "",
]
write(ROOT / "public/llms.txt", "\n".join(lines))
print(f"pages: {len(urls)} sitemap URLs")
