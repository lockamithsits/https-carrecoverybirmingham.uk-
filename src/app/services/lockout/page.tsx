import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, Steps, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "Locked Out of Your Car in Birmingham? Call 07725 943641",
  description: "Locked out of your car in Birmingham? Call 07725 943641 now for 24-hour lockout help. One call arranges help, day or night, any day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/services/lockout/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/services/lockout/" },
};

const FAQS = [
    { question: "My car battery is flat and the doors will not open. Can you help?", answer: "Yes. A flat car battery can stop the central locking from working. Call 07725 943641 and we will arrange help." },
    { question: "My central locking has stopped working. What should I do?", answer: "Call 07725 943641, tell us where your car is in Birmingham and what the locks are doing, and we will arrange help." },
    { question: "Can you help if a door handle is broken?", answer: "Yes. Tell us which door is affected when you call so we know what help your car needs." },
    { question: "I am locked out late at night. Can you still help?", answer: "Yes. Lockout help is arranged by phone at any hour of the day or night. Call 07725 943641." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://carrecoverybirmingham.uk/services/" },
    { "@type": "ListItem", position: 3, name: "Vehicle Lockout", item: "https://carrecoverybirmingham.uk/services/lockout/" }
  ],
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Vehicle Lockout",
  serviceType: "Vehicle Lockout",
  url: "https://carrecoverybirmingham.uk/services/lockout/",
  provider: {
    "@type": "AutomotiveBusiness",
    "@id": "https://carrecoverybirmingham.uk/#business",
    name: "Car Recovery Birmingham",
    telephone: "+447725943641",
  },
  areaServed: { "@type": "City", name: "Birmingham" },
};

const STEPS: [string, string][] = [
    ["Call and tell us you are locked out", "Ring 07725 943641 and tell us where your car is in Birmingham and why the doors will not open."],
    ["We arrange the lockout help", "We confirm the plan with you on the phone and arrange for someone to come to your car."],
    ["You are back in your car", "The car is opened so you can get in and drive. If the car still will not start, we arrange recovery instead."],
];

const RELATED = [
    { href: "/services/motorway-recovery/", label: "Motorway Recovery" },
    { href: "/services/vehicle-transport/", label: "Vehicle Transport" },
    { href: "/services/scrap-non-runner-collection/", label: "Scrap and Non-Runner Collection" },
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
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Vehicle Lockout in Birmingham" intro="If you are locked out of your car in Birmingham, call Car Recovery Birmingham on 07725 943641. We are open 24 hours a day, every day. Lockout help is roadside assistance to get you back into your car when the doors will not open. Tell us where your car is and we will arrange help for you." />
      <Section heading="What lockout help covers">
        <p>Lockout help is for the moment when you cannot get into your car — the doors are locked and you are outside. It happens when the battery in the car has gone flat, when the central locking has failed, or when the car has locked itself with you outside.</p>
        <p>When you call, we will ask where your car is and what has happened. Tell us if the car battery is flat, if the central locking is not working, or if a door handle is broken. That tells us what help your car needs.</p>
      </Section>
      <Steps heading="How lockout help works" steps={STEPS} />
      <Section heading="Vehicles we unlock" tone="grey">
        <p>If you are locked out of your car, van or motorbike — including electric and hybrid models — we can help you get back in. Tell us the make and model when you call.</p>
        <p>
          If your vehicle needs vehicle lockout in Birmingham, call 
          <a href="tel:+447725943641" className="font-semibold text-safety-dark hover:underline">
            07725 943641
          </a> 
          and tell us what has happened to it.
        </p>
      </Section>
      <Section heading="Locked out at home, at work, or on the road" tone="grey">
        <p>Lockout help is needed in ordinary places. At home, on the driveway, when the car battery has gone flat overnight and the central locking will not open. At work, in the car park, when the car has locked itself with you outside. On the road, at a petrol station or a shop, when a door handle breaks or the central locking fails. Wherever you are, tell us the place, the make and model of the car, and why the doors will not open.</p>
        <p>When you call, we will ask whether the car battery is flat, whether the central locking is working, and whether a door handle is broken. That tells us what help your car needs. Once the car is open and you are back in, check whether it will start — if it will not, we arrange <Link href="/services/breakdown-recovery/" className="font-semibold text-safety-dark hover:underline">breakdown recovery</Link> instead. Lockout help is arranged by phone at any hour, day or night, in Birmingham and the towns around it — see the <Link href="/areas-we-cover/" className="font-semibold text-safety-dark hover:underline">areas we cover</Link>.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about vehicle lockout" />
      <RelatedLinks heading="Related to vehicle lockout" links={RELATED} />
      <CallCta heading="Need vehicle lockout now?" text="Call us now for vehicle lockout in Birmingham. We are open 24 hours a day, every day." />
    </>
  );
}
