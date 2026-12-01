import type { Metadata } from "next";
import { PageHero, Section, Steps, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "Flat Battery Jump Start Birmingham | Call 07725 943641",
  description: "Flat battery in Birmingham? Call 07725 943641 now for a 24-hour jump start. One call arranges help, day or night, any day of the year, including weekends.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/services/jump-start/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/services/jump-start/" },
};

const FAQS = [
    { question: "Will a jump start fix my flat battery?", answer: "A jump start starts the car, but it does not repair a worn-out battery. If the car will not start again, call us and we will arrange recovery." },
    { question: "My car clicks but will not start. Is that a flat battery?", answer: "A clicking sound when you turn the key often means the battery is flat. Call 07725 943641 and tell us what you hear." },
    { question: "Can you jump start a car in a car park?", answer: "Yes. Tell us where the car is parked and we will arrange the jump start from there." },
    { question: "Can I call for a jump start at 3am?", answer: "Yes. The phone is answered through the night. Ring 07725 943641 whenever your car will not start." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://carrecoverybirmingham.uk/services/" },
    { "@type": "ListItem", position: 3, name: "Jump Start", item: "https://carrecoverybirmingham.uk/services/jump-start/" }
  ],
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Jump Start",
  serviceType: "Jump Start",
  url: "https://carrecoverybirmingham.uk/services/jump-start/",
  provider: {
    "@type": "AutomotiveBusiness",
    "@id": "https://carrecoverybirmingham.uk/#business",
    name: "Car Recovery Birmingham",
    telephone: "+447725943641",
  },
  areaServed: { "@type": "City", name: "Birmingham" },
};

const STEPS: [string, string][] = [
    ["Call and tell us the car will not start", "Ring 07725 943641 and tell us where your car is in Birmingham and what happens when you turn the key."],
    ["We arrange the jump start", "We confirm the plan with you on the phone and arrange for someone to come to your car."],
    ["Your car is started", "The battery is jump started and the engine is checked. If it will not hold a charge, we arrange recovery instead."],
];

const RELATED = [
    { href: "/services/tyre-change/", label: "Tyre Change" },
    { href: "/services/fuel-delivery/", label: "Fuel Delivery" },
    { href: "/services/lockout/", label: "Vehicle Lockout" },
    { href: "/how-to-jump-start-a-car/", label: "How to Jump Start a Car" },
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
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Jump Start in Birmingham" intro="If your car will not start because the battery is flat, call Car Recovery Birmingham on 07725 943641. We are open 24 hours a day, every day. A jump start gives the battery the power it needs to turn the engine over. Tell us where your car is in Birmingham and we will arrange help for you." />
      <Section heading="What a jump start does">
        <p>A jump start uses a charged battery or a jump pack to give a flat battery enough power to start the engine. It is the usual fix when a car has been left standing, when the lights were left on, or when cold weather has weakened an old battery.</p>
        <p>A jump start gets the car going, but it does not fix a battery that is worn out or a charging fault. If the car will not start again after a jump start, or the battery warning light stays on, tell us and we will arrange recovery instead.</p>
      </Section>
      <Steps heading="How a jump start works" steps={STEPS} />
      <Section heading="Vehicles we jump start" tone="grey">
        <p>We jump start cars, vans and motorbikes, and we can help with electric and hybrid vehicles too. Tell us the make and model when you call, so the right equipment is brought.</p>
        <p>
          If your vehicle needs jump start in Birmingham, call 
          <a href="tel:+447725943641" className="font-semibold text-safety-dark hover:underline">
            07725 943641
          </a> 
          and tell us what has happened to it.
        </p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about jump start" />
      <RelatedLinks heading="Related to jump start" links={RELATED} />
      <CallCta heading="Need jump start now?" text="Call us now for jump start in Birmingham. We are open 24 hours a day, every day." />
    </>
  );
}
