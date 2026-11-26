import Link from "next/link";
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
