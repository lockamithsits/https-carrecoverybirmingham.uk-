import type { Metadata } from "next";
import { PageHero, Section, Steps, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "Vehicle Transport in Birmingham | Call 07725 943641",
  description: "Need a car moved in Birmingham? Call 07725 943641 now for 24-hour vehicle transport. One call arranges it, day or night, any day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/services/vehicle-transport/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/services/vehicle-transport/" },
};

const FAQS = [
    { question: "Can you move a car with no MOT?", answer: "Yes. A car with no MOT cannot be driven on the road, but it can be moved by transport. Call 07725 943641 and tell us where it is." },
    { question: "Can you collect a car I have just bought?", answer: "Yes. Tell us where the car is and where it needs to go, and we will arrange the transport." },
    { question: "Does the car need to run for transport?", answer: "No. A car that does not run can still be loaded and moved. Tell us it does not run when you call." },
    { question: "Can vehicle transport be arranged on a weekend?", answer: "Yes. Transport is arranged by phone every day of the week. Call 07725 943641 and tell us where the car is and where it needs to go." },
    { question: "What is vehicle recovery in Birmingham?", answer: "Vehicle recovery is moving a vehicle that cannot be driven — after a breakdown, an accident, or because it has no MOT — to the place you agree with us on the phone. Call 07725 943641 and tell us where the vehicle is." },
    { question: "Can you transport a van as well as a car?", answer: "Yes. We transport vans as well as cars, motorbikes and electric or hybrid vehicles. Tell us what vehicle you have when you call 07725 943641." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://carrecoverybirmingham.uk/services/" },
    { "@type": "ListItem", position: 3, name: "Vehicle Transport", item: "https://carrecoverybirmingham.uk/services/vehicle-transport/" }
  ],
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Vehicle Transport",
  serviceType: "Vehicle Transport",
  url: "https://carrecoverybirmingham.uk/services/vehicle-transport/",
  provider: {
    "@type": "AutomotiveBusiness",
    "@id": "https://carrecoverybirmingham.uk/#business",
    name: "Car Recovery Birmingham",
    telephone: "+447725943641",
  },
  areaServed: { "@type": "City", name: "Birmingham" },
};

const STEPS: [string, string][] = [
    ["Call with the two addresses", "Ring 07725 943641 and tell us where the car is in Birmingham and where it needs to go."],
    ["We agree the transport plan", "We confirm the plan with you on the phone, including where the car will be picked up and dropped off."],
    ["Your car reaches its destination", "Your car is loaded and moved to the place you agreed with us. Make sure someone is there to meet it."],
];

const RELATED = [
    { href: "/services/scrap-non-runner-collection/", label: "Scrap and Non-Runner Collection" },
    { href: "/services/breakdown-recovery/", label: "Breakdown Recovery" },
    { href: "/services/flatbed-wheel-lift-towing/", label: "Flatbed and Wheel-Lift Towing" },
    { href: "/van-recovery-birmingham/", label: "Van Recovery" },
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
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Vehicle Transport in Birmingham" intro="If you need a car moved in Birmingham and it cannot be driven there, call Car Recovery Birmingham on 07725 943641. We are open 24 hours a day, every day. Vehicle transport moves a car from one place to another. Tell us where the car is and where it needs to go." />
      <Section heading="What vehicle transport covers">
        <p>Vehicle transport is for a car that needs to be moved but cannot be driven to its destination. The car may have no MOT, it may have been bought without being collected, or it may be a project car that is not on the road yet.</p>
        <p>When you call, tell us where the car is now, where it needs to go, and whether it can roll. That tells us how to load it and what kind of transport it needs.</p>
      </Section>
      <Steps heading="How vehicle transport works" steps={STEPS} />
      <Section heading="Vehicles we transport" tone="grey">
        <p>We transport cars, vans and motorbikes, including electric and hybrid vehicles, to garages and other places in Birmingham. Tell us where the vehicle needs to go when you call.</p>
        <p>
          If your vehicle needs vehicle transport in Birmingham, call 
          <a href="tel:+447725943641" className="font-semibold text-safety-dark hover:underline">
            07725 943641
          </a> 
          and tell us what has happened to it.
        </p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about vehicle transport" />
      <RelatedLinks heading="Related to vehicle transport" links={RELATED} />
      <CallCta heading="Need vehicle transport now?" text="Call us now for vehicle transport in Birmingham. We are open 24 hours a day, every day." />
    </>
  );
}
