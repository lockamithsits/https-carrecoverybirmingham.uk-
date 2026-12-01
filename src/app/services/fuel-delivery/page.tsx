import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, Steps, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "Out of Fuel Delivery Birmingham | Call 07725 943641",
  description: "Run out of fuel in Birmingham? Call 07725 943641 now for 24-hour fuel delivery. One call arranges help, day or night, any day of the year. Call now.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/services/fuel-delivery/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/services/fuel-delivery/" },
};

const FAQS = [
    { question: "How much fuel will you bring?", answer: "Enough fuel to get your car to the nearest petrol station. Tell us where your car is when you call." },
    { question: "I put petrol in my diesel car. What should I do?", answer: "Do not start the engine. Call 07725 943641, tell us what happened, and we will arrange recovery for your car." },
    { question: "Can you deliver diesel?", answer: "Yes. Tell us whether your car takes petrol or diesel when you call so the right fuel is brought." },
    { question: "Can I get fuel delivered late at night?", answer: "Yes. Fuel delivery is arranged by phone at any hour. Ring 07725 943641 and tell us where your car is." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://carrecoverybirmingham.uk/services/" },
    { "@type": "ListItem", position: 3, name: "Fuel Delivery", item: "https://carrecoverybirmingham.uk/services/fuel-delivery/" }
  ],
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Fuel Delivery",
  serviceType: "Fuel Delivery",
  url: "https://carrecoverybirmingham.uk/services/fuel-delivery/",
  provider: {
    "@type": "AutomotiveBusiness",
    "@id": "https://carrecoverybirmingham.uk/#business",
    name: "Car Recovery Birmingham",
    telephone: "+447725943641",
  },
  areaServed: { "@type": "City", name: "Birmingham" },
};

const STEPS: [string, string][] = [
    ["Call and tell us the fuel type", "Ring 07725 943641, tell us where your car is in Birmingham and whether it takes petrol or diesel."],
    ["We arrange the fuel delivery", "We confirm the plan with you on the phone and arrange for fuel to be brought to your car."],
    ["Your car is fuelled up", "Enough fuel is put in for you to reach a petrol station. If the wrong fuel went in, we arrange recovery instead."],
];

const RELATED = [
    { href: "/services/lockout/", label: "Vehicle Lockout" },
    { href: "/services/motorway-recovery/", label: "Motorway Recovery" },
    { href: "/services/vehicle-transport/", label: "Vehicle Transport" },
    { href: "/petrol-in-a-diesel-car/", label: "Petrol in a Diesel Car" },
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
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Fuel Delivery in Birmingham" intro="If your car has run out of fuel in Birmingham, call Car Recovery Birmingham on 07725 943641. We are open 24 hours a day, every day. Fuel delivery brings enough fuel to your car to get it to a petrol station. Tell us where your car is and what fuel it takes, and we will arrange help for you." />
      <Section heading="What fuel delivery covers">
        <p>Fuel delivery is for a car that has stopped because the tank is empty. Enough fuel is brought to the car so it can be driven to the nearest petrol station. It saves a tow for a car that has simply run dry.</p>
        <p>If you have put the wrong fuel in your car, do not start the engine. Petrol in a diesel car, or diesel in a petrol car, can damage the engine if the car is driven. Call us, tell us what fuel went in, and we will arrange recovery for the car.</p>
      </Section>
      <Steps heading="How fuel delivery works" steps={STEPS} />
      <Section heading="Vehicles we deliver fuel to" tone="grey">
        <p>We bring fuel to cars, vans and motorbikes that have run out, including electric and hybrid vehicles with a fuel tank. Tell us which fuel your car takes when you call.</p>
        <p>
          If your vehicle needs fuel delivery in Birmingham, call 
          <a href="tel:+447725943641" className="font-semibold text-safety-dark hover:underline">
            07725 943641
          </a> 
          and tell us what has happened to it.
        </p>
      </Section>
      <Section heading="Running out of fuel vs putting in the wrong fuel" tone="grey">
        <p>Running out of fuel and putting in the wrong fuel are two different problems, and they need different help. If the tank is simply empty, fuel delivery brings enough petrol or diesel to your car to get it to the nearest petrol station. Tell us where the car is and whether it takes petrol or diesel, and we will arrange it.</p>
        <p>If you put petrol in a diesel car, or diesel in a petrol car, do not start the engine — and switch it off if it is running. The wrong fuel can damage the engine once it is drawn through, so the car needs recovery to a garage, where the tank can be drained and the car checked before it is driven again. Our guide on <Link href="/petrol-in-a-diesel-car/" className="font-semibold text-safety-dark hover:underline">petrol in a diesel car</Link> explains what to do in each case. When you call, tell us what fuel went in and whether the engine was started, and we will arrange the recovery from there.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about fuel delivery" />
      <RelatedLinks heading="Related to fuel delivery" links={RELATED} />
      <CallCta heading="Need fuel delivery now?" text="Call us now for fuel delivery in Birmingham. We are open 24 hours a day, every day." />
    </>
  );
}
