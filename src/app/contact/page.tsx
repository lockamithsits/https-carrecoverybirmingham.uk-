import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Car Recovery Birmingham | Call 07725 943641",
  description:
    "Contact Car Recovery Birmingham by phone. Call +44 7725 943641 — we are open 24 hours a day, every day, for emergency car recovery in Birmingham.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/contact/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/contact/" },
};

export default function Contact() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
        Contact Car Recovery Birmingham
      </h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl bg-navy p-8 text-white">
          <h2 className="text-xl font-bold">Call us now</h2>
          <p className="mt-3 text-slate-200">
            The phone is answered 24 hours a day, every day.
          </p>
          <p className="mt-6">
            <a
              href={SITE.phoneHref}
              className="inline-block rounded-full bg-safety px-6 py-3 text-lg font-bold text-white hover:bg-safety-dark"
            >
              Call {SITE.phoneDisplay}
            </a>
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 p-8">
          <h2 className="text-xl font-bold text-slate-900">Opening hours</h2>
          <ul className="mt-4 space-y-2 text-slate-700">
            <li className="flex justify-between gap-4">
              <span>Monday – Friday</span>
              <span>Open 24 hours</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Saturday</span>
              <span>Open 24 hours</span>
            </li>
            <li className="flex justify-between gap-4">
              <span>Sunday</span>
              <span>Open 24 hours</span>
            </li>
          </ul>
          <p className="mt-6 text-slate-700">
            There is no online form. To reach us, call us on {SITE.phoneDisplay}.
          </p>
        </div>
      </div>
      <div className="mt-8 max-w-3xl space-y-5 leading-relaxed text-slate-700">
        <h2 className="text-xl font-bold text-slate-900">Have these details ready when you call</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Where you are</strong> — the street, the car park, or the nearest landmark.</li>
          <li><strong>Your car</strong> — the make, the model, and the colour.</li>
          <li><strong>What happened</strong> — a few words about the fault or the damage.</li>
          <li><strong>Where it needs to go</strong> — your home, or your garage and its address.</li>
        </ul>
        <p>
          We do not publish a street address. When you call, tell us where you are in
          Birmingham and what has happened to your car, and we will arrange your car
          recovery.
        </p>
        <p>
          We arrange recovery in Birmingham, Solihull, Sutton Coldfield, Edgbaston,
          Erdington, Handsworth, Smethwick, Dudley, Walsall, Wolverhampton and West
          Bromwich.
        </p>
      </div>
      <div className="mt-12 max-w-3xl space-y-5 leading-relaxed text-slate-700">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          What happens when you call
        </h2>
        <p>
          The phone is answered by us, day and night. Tell us where you are, what has
          happened to your car, and where the car needs to go — your home, or your garage
          and its address. On the phone, we agree the plan with you: where the car is,
          where it needs to go, and how it will be loaded. A car that will not move at
          all goes onto a flatbed; one that can still roll may be towed with a wheel-lift.
        </p>
        <p>
          While you wait, stay somewhere safe and keep your phone with you. If you are on
          a motorway, get out on the left-hand side and wait behind the barrier. If
          anything changes — the car moves, your phone runs low — call us again on{" "}
          {SITE.phoneDisplay} and tell us.
        </p>
      </div>
      <div className="mt-12 max-w-3xl space-y-5 leading-relaxed text-slate-700">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">When to call us</h2>
        <p>
          Call us if your car has broken down and cannot be driven — see{" "}
          <Link href="/services/breakdown-recovery/" className="font-semibold text-safety-dark hover:underline">
            breakdown recovery
          </Link>
          . Call us after an accident, if anyone is hurt call 999 first — see{" "}
          <Link href="/services/accident-recovery/" className="font-semibold text-safety-dark hover:underline">
            accident recovery
          </Link>
          . Call us if the battery is flat and the car will not start — see{" "}
          <Link href="/services/jump-start/" className="font-semibold text-safety-dark hover:underline">
            jump start
          </Link>
          ; if you have a puncture — see{" "}
          <Link href="/services/tyre-change/" className="font-semibold text-safety-dark hover:underline">
            tyre change
          </Link>
          ; if the tank is empty — see{" "}
          <Link href="/services/fuel-delivery/" className="font-semibold text-safety-dark hover:underline">
            fuel delivery
          </Link>
          ; or if you are locked out of your car — see{" "}
          <Link href="/services/lockout/" className="font-semibold text-safety-dark hover:underline">
            vehicle lockout
          </Link>
          .
        </p>
        <p>
          If your car has stopped on a motorway, call us with the motorway, the direction
          you are travelling and the nearest junction number — see{" "}
          <Link href="/services/motorway-recovery/" className="font-semibold text-safety-dark hover:underline">
            motorway recovery
          </Link>
          . If the car needs to be moved but cannot be driven, or it is a scrap car or a
          non-runner, see{" "}
          <Link href="/services/vehicle-transport/" className="font-semibold text-safety-dark hover:underline">
            vehicle transport
          </Link>{" "}
          and{" "}
          <Link href="/services/scrap-non-runner-collection/" className="font-semibold text-safety-dark hover:underline">
            scrap and non-runner collection
          </Link>
          . All of our services are listed on the{" "}
          <Link href="/services/" className="font-semibold text-safety-dark hover:underline">
            services page
          </Link>
          , and every area we cover is on the{" "}
          <Link href="/areas-we-cover/" className="font-semibold text-safety-dark hover:underline">
            areas page
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
