import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, Steps, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "24/7 Accident Recovery Birmingham | Call 07725 943641",
  description: "Had an accident in Birmingham? Call 07725 943641 now for 24-hour accident recovery. One call arranges your recovery, day or night, any day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/services/accident-recovery/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/services/accident-recovery/" },
};

const FAQS = [
    { question: "What should I do first after an accident?", answer: "If anyone is hurt, call 999. Then move to a safe place and call 07725 943641 to arrange recovery for your car." },
    { question: "Can you recover a car with a smashed wheel?", answer: "Yes. A car with a damaged wheel can be loaded onto a flatbed. Tell us about the damage when you call." },
    { question: "Will you take my car to a garage?", answer: "Yes. We take your car to the garage, home or other address you agree with us on the phone." },
    { question: "What if my car is blocking the road after an accident?", answer: "Stay somewhere safe and call 07725 943641. Tell us where the car is and we will arrange for it to be recovered from the road." },
    { question: "Is accident recovery the same as emergency vehicle recovery?", answer: "Accident recovery is a type of emergency vehicle recovery. If your car has been in an accident and cannot be driven, call 07725 943641 and we will arrange for it to be recovered from the scene." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://carrecoverybirmingham.uk/services/" },
    { "@type": "ListItem", position: 3, name: "Accident Recovery", item: "https://carrecoverybirmingham.uk/services/accident-recovery/" }
  ],
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Accident Recovery",
  serviceType: "Accident Recovery",
  url: "https://carrecoverybirmingham.uk/services/accident-recovery/",
  provider: {
    "@type": "AutomotiveBusiness",
    "@id": "https://carrecoverybirmingham.uk/#business",
    name: "Car Recovery Birmingham",
    telephone: "+447725943641",
  },
  areaServed: { "@type": "City", name: "Birmingham" },
};

const STEPS: [string, string][] = [
    ["Make sure everyone is safe", "If anyone is hurt, call 999 first. Move to a safe place away from traffic before you ring us."],
    ["Call and describe the damage", "Ring 07725 943641, tell us where the car is in Birmingham and what damage you can see."],
    ["We recover the car", "We arrange for your car to be recovered from the scene to the place you agreed with us on the phone."],
];

const RELATED = [
    { href: "/services/jump-start/", label: "Jump Start" },
    { href: "/services/tyre-change/", label: "Tyre Change" },
    { href: "/services/fuel-delivery/", label: "Fuel Delivery" },
    { href: "/what-to-do-after-a-car-accident/", label: "What to Do After a Car Accident" },
    { href: "/areas-we-cover/", label: "Car recovery in your area" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Accident Recovery in Birmingham" intro="If your car has been in an accident in Birmingham and cannot be driven, call Car Recovery Birmingham on 07725 943641. We are open 24 hours a day, every day. Tell us where the car is and what state it is in, and we will arrange for it to be recovered. If anyone is hurt, call 999 first." />
      <Section heading="What accident recovery covers">
        <p>Accident recovery moves a car that has been damaged in a collision and can no longer be driven. The car may have a broken wheel, a damaged bumper, a leaking fluid or a door that will not close. Recovery takes the car away from the scene so the road can be cleared.</p>
        <p>If your car has been in an accident, do not try to drive it if you are unsure it is safe. Call us from a safe place and describe the damage. We will arrange the recovery and agree with you where the car should go.</p>
      </Section>
      <Steps heading="How accident recovery works" steps={STEPS} />
      <Section heading="Vehicles we recover after an accident" tone="grey">
        <p>After an accident we recover damaged cars and vans, motorbikes, and electric or hybrid vehicles, from anywhere in Birmingham.</p>
        <p>
          If your vehicle needs accident recovery in Birmingham, call 
          <a href="tel:+447725943641" className="font-semibold text-safety-dark hover:underline">
            07725 943641
          </a> 
          and tell us what has happened to it.
        </p>
      </Section>
      <Section heading="What to tell us after an accident" tone="grey">
        <p>When you call, tell us where the car is — the street, the car park, or the motorway and the nearest junction — and what damage you can see. A broken wheel, a damaged bumper, a leaking fluid, a door that will not close: each one tells us how the car needs to be loaded. Also tell us whether the wheels still turn and whether the steering still works. A car that cannot roll is loaded onto a flatbed; a car that can still roll may be towed with a wheel-lift.</p>
        <p>If the car is blocking the road, stay somewhere safe and call us from there — do not stand in the carriageway to inspect the damage. If the accident happened on a motorway, get out on the left-hand side and stand behind the barrier. Our guide on <Link href="/what-to-do-after-a-car-accident/" className="font-semibold text-safety-dark hover:underline">what to do after a car accident</Link> explains the scene, the details to exchange and the recovery, step by step. If anyone is hurt, call 999 first — before you ring us.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about accident recovery" />
      <RelatedLinks heading="Related to accident recovery" links={RELATED} />
      <CallCta heading="Need accident recovery now?" text="Call us now for accident recovery in Birmingham. We are open 24 hours a day, every day." />
    </>
  );
}
