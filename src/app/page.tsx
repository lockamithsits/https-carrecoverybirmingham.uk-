import type { Metadata } from "next";
import Link from "next/link";
import { SITE, SERVICES, AREAS } from "@/lib/site";

export const metadata: Metadata = {
  title: "24/7 Car Recovery Birmingham | Call Now 07725 943641",
  description:
    "Broken down in Birmingham? Car Recovery Birmingham is open 24 hours a day, every day. Call 07725 943641 now for emergency car recovery help.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/" },
};

const FAQS = [
  {
    question: "What is Car Recovery Birmingham?",
    answer:
      "Car Recovery Birmingham is a car recovery service in Birmingham, open 24 hours a day, every day.",
  },
  {
    question: "How do I contact Car Recovery Birmingham?",
    answer: "Call us on +44 7725 943641. The phone is answered 24 hours a day, every day.",
  },
  {
    question: "Is Car Recovery Birmingham open at night?",
    answer: "Yes. We are open 24 hours a day, every day.",
  },
  {
    question: "Where does Car Recovery Birmingham operate?",
    answer:
      "We operate in Birmingham and the towns around it — Solihull, Sutton Coldfield, Edgbaston, Erdington, Handsworth, Smethwick, Dudley, Walsall, Wolverhampton and West Bromwich.",
  },
  {
    question: "How much does car recovery in Birmingham cost?",
    answer:
      "Call us on 07725 943641 for a fixed quote for your car and where it is. There is no price list here because the price depends on the car and the place it needs to be recovered from.",
  },
  {
    question: "Do you offer 24/7 car recovery in Birmingham?",
    answer:
      "Yes. We are open 24 hours a day, every day, including nights, weekends and bank holidays. Call 07725 943641 at any hour.",
  },
  {
    question: "Can I get car recovery near me in Birmingham?",
    answer:
      "Yes. If you are in Birmingham, call 07725 943641 and tell us where your car is. We will arrange your recovery from there, 24 hours a day.",
  },
  {
    question: "What is emergency vehicle recovery?",
    answer:
      "Emergency vehicle recovery is recovery for a vehicle that has broken down or been in an accident and cannot be driven. Call 07725 943641 and tell us where the vehicle is and what has happened to it.",
  },
  {
    question: "My car is stuck in Birmingham. Can you recover it?",
    answer:
      "Yes. If your car is stuck and cannot be driven, call 07725 943641. Tell us where the car is and whether it can roll, and we will arrange the recovery.",
  },
  {
    question: "Do you recover vehicles in Birmingham, UK?",
    answer:
      "Yes. We arrange vehicle recovery across Birmingham in the UK, 24 hours a day, every day. Call 07725 943641 and tell us where your vehicle is.",
  },
  {
    question: "How do I choose a reliable car recovery company in Birmingham?",
    answer:
      "Ask what the recovery covers, where the car will be taken, and how the price is worked out before you agree. We arrange recovery by phone, 24 hours a day, and give you a fixed quote for your car when you call 07725 943641.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="text-sm font-semibold tracking-wide text-orange-300">
            Emergency Car Recovery · Birmingham · Open 24 Hours
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
            24/7 Car Recovery in Birmingham
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-200">
            Broken down in Birmingham? We are open 24 hours a day, every day. Call now and
            speak to us.
          </p>
          <p className="mt-8">
            <a
              href={SITE.phoneHref}
              className="inline-block rounded-full bg-safety px-8 py-4 text-lg font-bold text-white hover:bg-safety-dark"
            >
              Call {SITE.phoneDisplay} Now
            </a>
          </p>
          <p className="mt-4 text-sm text-slate-300">
            Open 24 hours, every day — including nights, weekends and bank holidays.
          </p>
        </div>
      </section>

      {/* What car recovery in Birmingham is */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            What is car recovery in Birmingham?
          </h2>
          <p className="mt-6 leading-relaxed text-slate-700">
            Car recovery in Birmingham is the service that moves a car that cannot be driven —
            after a breakdown or an accident — from where it stopped to a garage, your home, or
            another place you agree on the phone.
          </p>
          <p className="mt-4 leading-relaxed text-slate-700">
            Car Recovery Birmingham arranges{" "}
            <Link
              href="/services/"
              className="font-semibold text-safety-dark hover:underline"
            >
              car recovery services
            </Link>{" "}
            across Birmingham and the{" "}
            <Link
              href="/areas-we-cover/"
              className="font-semibold text-safety-dark hover:underline"
            >
              towns around it
            </Link>
            , 24 hours a day, every day. Recovery is arranged by phone only: call 07725
            943641, tell us where your car is, and we will arrange it from there.
          </p>
        </div>
      </section>

      {/* Vehicles we recover */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Vehicles we recover in Birmingham
          </h2>
          <p className="mt-6 leading-relaxed text-slate-700">
            We recover cars of every size, from a small hatchback to a large family car. Tell us
            the make, the model and the colour when you call, so the driver can find your car
            when they arrive.
          </p>
          <p className="mt-4 leading-relaxed text-slate-700">
            <Link
              href="/van-recovery-birmingham/"
              className="font-semibold text-safety-dark hover:underline"
            >
              Van recovery
            </Link>{" "}
            covers vans that will not start, vans with a flat battery or a flat tyre, and vans
            that have been in an accident — including vans carrying a load.{" "}
            <Link
              href="/motorcycle-and-4x4-recovery/"
              className="font-semibold text-safety-dark hover:underline"
            >
              Motorbike and 4x4 recovery
            </Link>{" "}
            covers motorbikes, which are loaded upright and never ridden onto the recovery
            vehicle, and 4x4s, which are heavier and taller than a car and may be stuck off
            the road. Electric and hybrid vehicles are recovered too — tell us it is electric
            or hybrid when you call, because the high-voltage battery needs different
            handling from a petrol or diesel car.
          </p>
        </div>
      </section>

      {/* Where we recover */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Where we recover in Birmingham
          </h2>
          <p className="mt-6 leading-relaxed text-slate-700">
            On the motorways around Birmingham — the M6, the M5, the M42 and the M54 — we
            arrange{" "}
            <Link
              href="/services/motorway-recovery/"
              className="font-semibold text-safety-dark hover:underline"
            >
              motorway recovery
            </Link>
            . Tell us which motorway you are on, the direction you are travelling and the
            nearest junction number. On a smart motorway, use an emergency area if you can
            reach one, then get out on the left-hand side and wait behind the barrier.
          </p>
          <p className="mt-4 leading-relaxed text-slate-700">
            In the city, we recover cars from the city centre, a side street, a car park, a
            petrol station or a driveway at home. Tell us the street, the car park or the
            nearest landmark when you call. We also arrange recovery in the{" "}
            <Link
              href="/areas-we-cover/"
              className="font-semibold text-safety-dark hover:underline"
            >
              towns around Birmingham
            </Link>{" "}
            — Solihull, Sutton Coldfield, Edgbaston, Erdington, Handsworth, Smethwick,
            Dudley, Walsall, Wolverhampton and West Bromwich — day and night, every day.
          </p>
        </div>
      </section>

      {/* What happens when you call */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            What happens when you call
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-3">
            <li className="rounded-xl border border-slate-200 p-6">
              <p className="text-3xl font-bold text-safety">1</p>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">Call us</h3>
              <p className="mt-2 text-slate-700">
                Call {SITE.phoneShort}. The phone is answered 24 hours a day, every day.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200 p-6">
              <p className="text-3xl font-bold text-safety">2</p>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">Tell us where you are</h3>
              <p className="mt-2 text-slate-700">
                Tell us where you are in Birmingham and what has happened to your car.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200 p-6">
              <p className="text-3xl font-bold text-safety">3</p>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">
                We arrange your recovery
              </h3>
              <p className="mt-2 text-slate-700">
                We arrange your car recovery from there. Stay somewhere safe while you wait.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* Why call us */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Why call us</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-slate-900">Open 24 hours</h3>
              <p className="mt-2 text-slate-700">
                Day and night, every day of the year. If your car breaks down at 3am, you can
                still call us.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-slate-900">Across Birmingham</h3>
              <p className="mt-2 text-slate-700">
                Car recovery in Birmingham. Tell us where you are in the city and we will
                arrange your recovery.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-slate-900">One call</h3>
              <p className="mt-2 text-slate-700">
                No form to fill in and no account to set up. One call is all it takes to
                reach us.
              </p>
            </div>
          </div>
          <p className="mt-8">
            <Link
              href="/about/"
              className="font-semibold text-safety-dark hover:underline"
            >
              More about Car Recovery Birmingham →
            </Link>
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Car recovery services in Birmingham
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <li key={s.href} className="rounded-xl border border-slate-200 p-5">
                <Link href={s.href} className="font-semibold text-safety-dark hover:underline">
                  {s.name} in Birmingham →
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link
              href="/services/"
              className="font-semibold text-safety-dark hover:underline"
            >
              View all car recovery services →
            </Link>
          </p>
        </div>
      </section>

      {/* Areas */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">Areas we cover</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {AREAS.map((a) => (
              <li key={a.href} className="rounded-xl border border-slate-200 bg-white p-5">
                <Link href={a.href} className="font-semibold text-safety-dark hover:underline">
                  Car Recovery in {a.name} →
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link
              href="/areas-we-cover/"
              className="font-semibold text-safety-dark hover:underline"
            >
              View all areas we cover →
            </Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-6">
            {FAQS.map((f) => (
              <div key={f.question} className="border-b border-slate-200 pb-6 last:border-0">
                <h3 className="text-lg font-semibold text-slate-900">{f.question}</h3>
                <p className="mt-2 leading-relaxed text-slate-700">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-safety text-white">
        <div className="mx-auto max-w-5xl px-4 py-14 text-center sm:px-6">
          <h2 className="text-2xl font-bold sm:text-3xl">Broken down now?</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-orange-50">
            Call us now. We are open 24 hours a day, every day.
          </p>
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
    </>
  );
}
