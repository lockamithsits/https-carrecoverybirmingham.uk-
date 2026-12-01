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
