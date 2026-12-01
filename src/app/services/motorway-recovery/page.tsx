import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, Steps, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "24/7 Motorway Recovery Birmingham | Call 07725 943641",
  description: "Broken down on the M6, M5 or M42 near Birmingham? Call 07725 943641 now for 24-hour motorway recovery help, day or night, any day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/services/motorway-recovery/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/services/motorway-recovery/" },
};

const FAQS = [
    { question: "What should I do if my car breaks down on the M6?", answer: "Get to an emergency area or the hard shoulder, switch on your hazard lights, get out on the left-hand side and stand behind the barrier. Then call 07725 943641." },
    { question: "Which motorways do you cover near Birmingham?", answer: "The M6, the M5, the M42 and the M54 around Birmingham. Tell us which motorway you are on and the nearest junction when you call." },
    { question: "What if I break down on the M54 near Birmingham?", answer: "The M54 starts near Wolverhampton at junction 10a of the M6 and runs west towards Telford and Shrewsbury. Get to an emergency area or the hard shoulder, switch on your hazard lights, get out on the left and stand behind the barrier. Then call 07725 943641 with the junction number and your direction of travel." },
    { question: "What is an emergency area?", answer: "An emergency area is a marked lay-by on a smart motorway where you can stop safely. Use one if you can reach it, then call us." },
    { question: "What if I break down on the motorway at night?", answer: "Get to an emergency area or the hard shoulder, switch on your hazard lights, get out on the left and stand behind the barrier. Then call 07725 943641." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://carrecoverybirmingham.uk/services/" },
    { "@type": "ListItem", position: 3, name: "Motorway Recovery", item: "https://carrecoverybirmingham.uk/services/motorway-recovery/" }
  ],
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Motorway Recovery",
  serviceType: "Motorway Recovery",
  url: "https://carrecoverybirmingham.uk/services/motorway-recovery/",
  provider: {
    "@type": "AutomotiveBusiness",
    "@id": "https://carrecoverybirmingham.uk/#business",
    name: "Car Recovery Birmingham",
    telephone: "+447725943641",
  },
  areaServed: { "@type": "City", name: "Birmingham" },
};

const STEPS: [string, string][] = [
    ["Get to a safe place", "Move to an emergency area or the hard shoulder, switch on your hazard lights, and get out on the left-hand side. Stand behind the barrier."],
    ["Call with your location", "Ring 07725 943641 and tell us the motorway, the direction you are travelling, and the nearest junction number."],
    ["We recover your car", "We arrange for your car to be recovered from the motorway to the place you agreed with us on the phone."],
];

const RELATED = [
    { href: "/services/vehicle-transport/", label: "Vehicle Transport" },
    { href: "/services/scrap-non-runner-collection/", label: "Scrap and Non-Runner Collection" },
    { href: "/services/breakdown-recovery/", label: "Breakdown Recovery" },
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
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Motorway Recovery in Birmingham" intro="If your car has broken down on a motorway near Birmingham — the M6, the M5, the M42 or the M54 — call Car Recovery Birmingham on 07725 943641. We are open 24 hours a day, every day. Tell us which motorway you are on, which direction you are travelling and the nearest junction, and we will arrange your recovery." />
      <Section heading="What motorway recovery covers">
        <p>Motorway recovery moves a car that has stopped on a motorway and cannot be driven. A motorway is the most dangerous place to break down, because traffic is moving at high speed and there is little room beside the carriageway.</p>
        <p>On a smart motorway, use an emergency area if you can reach one. If you cannot, stop on the hard shoulder where there is one, switch on your hazard lights, and get out of the car on the left-hand side. Stand behind the barrier and call us from there.</p>
      </Section>
      <Steps heading="How motorway recovery works" steps={STEPS} />
      <Section heading="Vehicles we recover from the motorway" tone="grey">
        <p>From the M6, M5, M42 and M54 around Birmingham we recover cars and vans, motorbikes, and electric or hybrid vehicles.</p>
        <p>
          If your vehicle needs motorway recovery in Birmingham, call 
          <a href="tel:+447725943641" className="font-semibold text-safety-dark hover:underline">
            07725 943641
          </a> 
          and tell us what has happened to it.
        </p>
      </Section>
      <Section heading="The motorways around Birmingham" tone="grey">
        <p>The M6 runs north to south past Birmingham, close to <Link href="/areas/erdington/" className="font-semibold text-safety-dark hover:underline">Erdington</Link> at junction 5, <Link href="/areas/walsall/" className="font-semibold text-safety-dark hover:underline">Walsall</Link> at junctions 7 and 9, and <Link href="/areas/wolverhampton/" className="font-semibold text-safety-dark hover:underline">Wolverhampton</Link> at junctions 10, 10a and 11. The M5 runs to the south-west, past <Link href="/areas/dudley/" className="font-semibold text-safety-dark hover:underline">Dudley</Link> at junction 2 and <Link href="/areas/smethwick/" className="font-semibold text-safety-dark hover:underline">Smethwick</Link> and <Link href="/areas/west-bromwich/" className="font-semibold text-safety-dark hover:underline">West Bromwich</Link> at junction 1. The M42 runs to the south-east, past <Link href="/areas/solihull/" className="font-semibold text-safety-dark hover:underline">Solihull</Link> at junctions 4, 5 and 6, near Birmingham Airport and the National Exhibition Centre. The M54 starts near Wolverhampton at junction 10a of the M6 and runs west towards Telford and Shrewsbury.</p>
        <p>When you call from any of these motorways, give us the motorway, the direction you are travelling and the nearest junction number. That is enough for us to arrange your recovery. Our <Link href="/breakdown-safety-guide/" className="font-semibold text-safety-dark hover:underline">breakdown safety guide</Link> explains what to do first — emergency areas, hard shoulders, hazard lights and where to wait — and the Highway Code rules on breakdowns and incidents (rules 274 to 287) set out the same advice.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about motorway recovery" />
      <RelatedLinks heading="Related to motorway recovery" links={RELATED} />
      <CallCta heading="Need motorway recovery now?" text="Call us now for motorway recovery in Birmingham. We are open 24 hours a day, every day." />
    </>
  );
}
