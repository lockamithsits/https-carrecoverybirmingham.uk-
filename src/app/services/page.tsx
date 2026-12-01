import type { Metadata } from "next";
import { PageHero, Section, FaqSection, RelatedLinks, CallCta } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "Car Recovery Services Birmingham | Call 07725 943641",
  description: "All car recovery services in Birmingham in one place. Call 07725 943641 now — open 24 hours a day, every day, for recovery help across the city.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/services/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/services/" },
};

const FAQS = [
    { question: "Which car recovery services are available near me?", answer: "Breakdown recovery, flatbed and wheel-lift towing, accident recovery, jump start, tyre change, fuel delivery, lockout, motorway recovery, vehicle transport and scrap collection are all arranged by phone in Birmingham. Call 07725 943641 and tell us what has happened to your car." },
    { question: "Can you send a recovery truck near me?", answer: "Yes. If your car needs a flatbed or a wheel-lift tow in Birmingham, call 07725 943641 and tell us where the car is. We will arrange the truck from there." },
    { question: "How do I find a recovery service near me?", answer: "Call 07725 943641 and tell us where your car is in Birmingham. We will tell you what help your car needs and arrange it by phone, 24 hours a day." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://carrecoverybirmingham.uk/services/" }
  ],
};

const RELATED = [
    { href: "/services/breakdown-recovery/", label: "Breakdown Recovery" },
    { href: "/services/flatbed-wheel-lift-towing/", label: "Flatbed and Wheel-Lift Towing" },
    { href: "/services/accident-recovery/", label: "Accident Recovery" },
    { href: "/services/jump-start/", label: "Jump Start" },
    { href: "/services/tyre-change/", label: "Tyre Change" },
    { href: "/services/fuel-delivery/", label: "Fuel Delivery" },
    { href: "/services/lockout/", label: "Vehicle Lockout" },
    { href: "/services/motorway-recovery/", label: "Motorway Recovery" },
    { href: "/services/vehicle-transport/", label: "Vehicle Transport" },
    { href: "/services/scrap-non-runner-collection/", label: "Scrap and Non-Runner Collection" },
    { href: "/areas-we-cover/", label: "Car recovery in your area" },
    { href: "/breakdown-safety-guide/", label: "What to do if your car breaks down" },
    { href: "/how-to-jump-start-a-car/", label: "How to jump start a car" },
    { href: "/petrol-in-a-diesel-car/", label: "Petrol in a diesel car" },
    { href: "/how-to-prepare-for-safe-recovery/", label: "How to prepare for safe recovery" },
    { href: "/what-to-do-after-a-car-accident/", label: "What to do after a car accident" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Car Recovery Services in Birmingham" intro="These are the car recovery services we arrange in Birmingham, by phone, 24 hours a day. Pick the service that matches what has happened to your car, or call 07725 943641 and tell us — we will work out what help your car needs." />
      <Section heading="Our recovery services">
        <h3 className="mt-8 text-xl font-bold text-slate-900 first:mt-0">Emergency help</h3>
        <p className="mt-2">If your car has stopped and cannot be driven, start with breakdown recovery or motorway recovery. Both are arranged by phone, 24 hours a day.</p>
        <h3 className="mt-8 text-xl font-bold text-slate-900 first:mt-0">Cars that will not move</h3>
        <p className="mt-2">Flatbed and wheel-lift towing, accident recovery and vehicle transport move cars that cannot be driven to where they need to go.</p>
        <h3 className="mt-8 text-xl font-bold text-slate-900 first:mt-0">Small problems at the roadside</h3>
        <p className="mt-2">A flat battery, a puncture, an empty tank or locked doors can often be fixed at the roadside. Jump start, tyre change, fuel delivery and lockout help are arranged by phone.</p>
        <h3 className="mt-8 text-xl font-bold text-slate-900 first:mt-0">Cars at the end of the road</h3>
        <p className="mt-2">Scrap and non-runner collection takes away a car that will not start or is no longer worth repairing.</p>
      </Section>
      <Section heading="How recovery is arranged" tone="grey">
        <p>Every service is arranged the same way: one phone call on 07725 943641, day or night. Tell us where the car is, what has happened to it, and where it needs to go — your home, or your garage and its address. We confirm the plan with you on the phone, including how the car will be loaded. A car that cannot be driven at all goes onto a flatbed; a car that can still roll may be towed with a wheel-lift.</p>
        <p>Some problems are fixed at the roadside — a flat battery, a puncture, an empty tank — and some need the car to be moved: a breakdown, an accident, a car with no MOT, or a car that will not start at all. If you are not sure which service your car needs, call us and describe what has happened. We will work out what help it needs. Our guides explain what to do while you wait: <a href="/breakdown-safety-guide/" className="font-semibold text-safety-dark hover:underline">what to do if your car breaks down</a>, <a href="/how-to-jump-start-a-car/" className="font-semibold text-safety-dark hover:underline">how to jump start a car</a>, <a href="/petrol-in-a-diesel-car/" className="font-semibold text-safety-dark hover:underline">what to do with petrol in a diesel car</a>, <a href="/how-to-prepare-for-safe-recovery/" className="font-semibold text-safety-dark hover:underline">how to prepare for safe recovery</a>, and <a href="/what-to-do-after-a-car-accident/" className="font-semibold text-safety-dark hover:underline">what to do after a car accident</a>.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about car recovery services near you" />
      <RelatedLinks heading="All services" links={RELATED} />
      <CallCta heading="Not sure which service you need?" text="Call us and tell us what has happened to your car. We will work out what help it needs." />
    </>
  );
}
