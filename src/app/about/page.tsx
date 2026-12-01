import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Car Recovery Birmingham | 24 Hour Recovery Service",
  description:
    "Find out about Car Recovery Birmingham — a car recovery service in Birmingham, open 24 hours a day, every day. Call 07725 943641 now for help.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/about/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/about/" },
};

export default function About() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
        About Car Recovery Birmingham
      </h1>
      <div className="mt-6 max-w-3xl space-y-5 leading-relaxed text-slate-700">
        <p>
          Car Recovery Birmingham is a car recovery service in Birmingham. If your car breaks
          down, call us and we will arrange your car recovery.
        </p>
        <p>
          We are open 24 hours a day, every day — day and night, weekends and bank holidays.
          There is no time when the phone is not answered.
        </p>
        <p>
          To reach us, call {SITE.phoneDisplay}. There is no form to fill in and no account
          to set up. One call is all it takes.
        </p>
        <p>
          We operate in Birmingham and the towns around it — Solihull, Sutton Coldfield,
          Edgbaston, Erdington, Handsworth, Smethwick, Dudley, Walsall, Wolverhampton and
          West Bromwich. When you call, tell us where you are and what has happened to
          your car.
        </p>
      </div>
      <h2 className="mt-12 text-2xl font-bold text-slate-900 sm:text-3xl">
        How car recovery works
      </h2>
      <div className="mt-6 max-w-3xl space-y-5 leading-relaxed text-slate-700">
        <p>
          Recovery is arranged by phone. Call {SITE.phoneDisplay}, tell us where your car
          is and what has happened to it, and we will arrange the recovery from there. We
          confirm the plan with you on the phone — where the car is, and where it needs to
          go — before anything is loaded.
        </p>
        <p>
          The car is taken to the place you agree with us: your home, or your garage and
          its address. If the car cannot be driven, it is loaded onto a flatbed or towed
          with a wheel-lift, depending on the car and what has happened to it. While you
          wait, stay somewhere safe and keep your phone with you.
        </p>
      </div>
      <h2 className="mt-12 text-2xl font-bold text-slate-900 sm:text-3xl">Who we help</h2>
      <div className="mt-6 max-w-3xl space-y-5 leading-relaxed text-slate-700">
        <p>
          We help drivers whose car has broken down, drivers who have had an accident, and
          drivers whose car will not start. We recover cars,{" "}
          <Link href="/van-recovery-birmingham/" className="font-semibold text-safety-dark hover:underline">
            vans
          </Link>
          ,{" "}
          <Link href="/motorcycle-and-4x4-recovery/" className="font-semibold text-safety-dark hover:underline">
            motorbikes and 4x4s
          </Link>
          , and electric and hybrid vehicles. A flat battery, a puncture, an empty tank,
          a locked door, a car with no MOT, or a car at the end of its life — each one has
          its own service, and you can read about all of them on our{" "}
          <Link href="/services/" className="font-semibold text-safety-dark hover:underline">
            services page
          </Link>
          .
        </p>
      </div>
      <h2 className="mt-12 text-2xl font-bold text-slate-900 sm:text-3xl">Where we work</h2>
      <div className="mt-6 max-w-3xl space-y-5 leading-relaxed text-slate-700">
        <p>
          We arrange recovery across Birmingham — the city centre and the outer districts —
          and in the towns around it, including Solihull, Sutton Coldfield, Edgbaston,
          Erdington, Handsworth, Smethwick, Dudley, Walsall, Wolverhampton and West
          Bromwich. We also recover cars from the motorways around Birmingham: the M6, the
          M5, the M42 and the M54. See the full list on our{" "}
          <Link href="/areas-we-cover/" className="font-semibold text-safety-dark hover:underline">
            areas page
          </Link>
          .
        </p>
      </div>
      <p className="mt-10">
        <a
          href={SITE.phoneHref}
          className="inline-block rounded-full bg-safety px-6 py-3 font-bold text-white hover:bg-safety-dark"
        >
          Call {SITE.phoneDisplay}
        </a>
      </p>
      <p className="mt-6">
        <Link href="/contact/" className="font-semibold text-safety-dark hover:underline">
          Contact Car Recovery Birmingham →
        </Link>
      </p>
    </div>
  );
}
