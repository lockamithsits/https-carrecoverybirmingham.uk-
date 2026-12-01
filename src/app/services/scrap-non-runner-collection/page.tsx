import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, Steps, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "Scrap Car Collection Birmingham | Call 07725 943641",
  description: "Got a scrap or non-runner car in Birmingham? Call 07725 943641 now for 24-hour collection. One call arranges it, day or night, any day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/services/scrap-non-runner-collection/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/services/scrap-non-runner-collection/" },
};

const FAQS = [
    { question: "What is a non-runner car?", answer: "A non-runner is a car that will not start or cannot be driven. Call 07725 943641 and we will arrange to collect it." },
    { question: "My car has no keys. Can you still collect it?", answer: "Tell us the keys are missing when you call. We will work out how the car can be loaded and collected." },
    { question: "My car is on a driveway. Can you collect it from there?", answer: "Yes. Tell us where the car is parked and make sure it can be reached by the collection truck." },
    { question: "Can a scrap car be collected on a Sunday?", answer: "Yes. Collection is arranged by phone every day of the week. Call 07725 943641 and tell us where the car is." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://carrecoverybirmingham.uk/services/" },
    { "@type": "ListItem", position: 3, name: "Scrap and Non-Runner Collection", item: "https://carrecoverybirmingham.uk/services/scrap-non-runner-collection/" }
  ],
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Scrap and Non-Runner Collection",
  serviceType: "Scrap and Non-Runner Collection",
  url: "https://carrecoverybirmingham.uk/services/scrap-non-runner-collection/",
  provider: {
    "@type": "AutomotiveBusiness",
    "@id": "https://carrecoverybirmingham.uk/#business",
    name: "Car Recovery Birmingham",
    telephone: "+447725943641",
  },
  areaServed: { "@type": "City", name: "Birmingham" },
};

const STEPS: [string, string][] = [
    ["Call and tell us about the car", "Ring 07725 943641 and tell us where the car is in Birmingham, whether it rolls, and whether you have the keys."],
    ["We agree the collection", "We confirm the plan with you on the phone, including when the car will be collected."],
    ["Your car is collected", "Your car is loaded and collected. Make sure the car is reachable and someone is there to meet us."],
];

const RELATED = [
    { href: "/services/breakdown-recovery/", label: "Breakdown Recovery" },
    { href: "/services/flatbed-wheel-lift-towing/", label: "Flatbed and Wheel-Lift Towing" },
    { href: "/services/accident-recovery/", label: "Accident Recovery" },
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
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Scrap and Non-Runner Collection in Birmingham" intro="If you have a scrap car or a non-runner in Birmingham that needs to be collected, call Car Recovery Birmingham on 07725 943641. We are open 24 hours a day, every day. A non-runner is a car that will not start or cannot be driven. Tell us where the car is and we will arrange to collect it." />
      <Section heading="What scrap and non-runner collection covers">
        <p>Collection is for a car at the end of its life, or a car that has stood for so long it will not start. The car may have a failed MOT, a seized engine, or damage that costs more to repair than the car is worth.</p>
        <p>When you call, tell us where the car is, whether it rolls, and whether the keys are with it. That tells us how to load it and what needs to happen at the collection.</p>
      </Section>
      <Steps heading="How collection works" steps={STEPS} />
      <Section heading="Vehicles we collect" tone="grey">
        <p>We collect scrap and non-runner cars and vans, motorbikes, and electric or hybrid vehicles from anywhere in Birmingham.</p>
        <p>
          If your vehicle needs scrap and non-runner collection in Birmingham, call 
          <a href="tel:+447725943641" className="font-semibold text-safety-dark hover:underline">
            07725 943641
          </a> 
          and tell us what has happened to it.
        </p>
      </Section>
      <Section heading="Before the collection" tone="grey">
        <p>Before the collection, make sure the car can be reached by the collection truck — clear the way to it if it is parked behind another car or behind a gate. Take your personal belongings out of the car, including bags and documents, and check the boot and the glovebox. If you have the keys, have them ready; if the keys are missing, tell us when you call, so we know how the car can be loaded.</p>
        <p>Someone needs to be there to meet us when the car is collected, so we can agree the collection and confirm where the car is going. A car that cannot roll may need to be winched onto the vehicle, so tell us whether it rolls when you call. If the car is not a scrap car but needs to be moved because it cannot be driven — a car with no MOT, a car that has just been bought, or a project car — see <Link href="/services/vehicle-transport/" className="font-semibold text-safety-dark hover:underline">vehicle transport</Link> instead. A car that has broken down on the road needs <Link href="/services/breakdown-recovery/" className="font-semibold text-safety-dark hover:underline">breakdown recovery</Link>.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about scrap and non-runner collection" />
      <RelatedLinks heading="Related to scrap and non-runner collection" links={RELATED} />
      <CallCta heading="Need scrap and non-runner collection now?" text="Call us now for scrap and non-runner collection in Birmingham. We are open 24 hours a day, every day." />
    </>
  );
}
