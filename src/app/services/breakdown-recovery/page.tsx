import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, Steps, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "24/7 Breakdown Recovery Birmingham | Call 07725 943641",
  description: "Broken down in Birmingham? Call 07725 943641 now for 24-hour breakdown recovery. One call arranges your recovery, day or night, any day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/services/breakdown-recovery/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/services/breakdown-recovery/" },
};

const FAQS = [
    { question: "What should I do first if my car breaks down in Birmingham?", answer: "Move to a safe place if you can, then call 07725 943641. Tell us where you are and what has happened to your car." },
    { question: "Do I need to stay with my car while I wait?", answer: "Stay somewhere safe near your car if you can, and keep your phone with you. If you feel unsafe, move away from the road and call us from there." },
    { question: "Can you recover my car from a car park?", answer: "Yes. If your car cannot be driven, call us and tell us where it is. We will arrange the recovery from there." },
    { question: "What details do I need when I call?", answer: "Your location in Birmingham and a short description of what happened to your car. That is enough for us to arrange your recovery." },
    { question: "What does car recovery breakdown mean?", answer: "Car recovery breakdown means a car has broken down and cannot be driven, so recovery moves it. Call 07725 943641, tell us where the car is and what has happened, and we will arrange the recovery." },
    { question: "My car is stuck after breaking down. Can you recover it?", answer: "Yes. Tell us where the car is, whether it can roll, and what has happened to it. Call 07725 943641 and we will arrange the recovery from there." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://carrecoverybirmingham.uk/services/" },
    { "@type": "ListItem", position: 3, name: "Breakdown Recovery", item: "https://carrecoverybirmingham.uk/services/breakdown-recovery/" }
  ],
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Breakdown Recovery",
  serviceType: "Breakdown Recovery",
  url: "https://carrecoverybirmingham.uk/services/breakdown-recovery/",
  provider: {
    "@type": "AutomotiveBusiness",
    "@id": "https://carrecoverybirmingham.uk/#business",
    name: "Car Recovery Birmingham",
    telephone: "+447725943641",
  },
  areaServed: { "@type": "City", name: "Birmingham" },
};

const STEPS: [string, string][] = [
    ["Phone us first", "Ring 07725 943641 and tell us where your car is in Birmingham and what went wrong with it."],
    ["We plan the recovery", "We work out the right recovery for your car and where it is, then confirm the plan with you on the phone."],
    ["Your car is recovered", "Your car is recovered to the place you agreed with us. Stay in a safe spot and keep your phone with you."],
];

const RELATED = [
    { href: "/services/flatbed-wheel-lift-towing/", label: "Flatbed and Wheel-Lift Towing" },
    { href: "/services/accident-recovery/", label: "Accident Recovery" },
    { href: "/services/jump-start/", label: "Jump Start" },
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
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Breakdown Recovery in Birmingham" intro="If your car has stopped on a Birmingham road, call Car Recovery Birmingham on 07725 943641. We are open 24 hours a day, every day, and we arrange breakdown recovery by phone. Tell us where you are and what has happened, and we will arrange for your car to be recovered. Stay somewhere safe while you wait." />
      <Section heading="What breakdown recovery means">
        <p>Breakdown recovery is the service that moves your car when it cannot be driven. A fault, a flat battery, a burst tyre or a warning light can leave a car stuck where it stopped. Recovery gets the car off the road and to the place you agree with us on the phone.</p>
        <p>You do not need to work out what is wrong with the car before you ring. Tell us where the car is, what you noticed, and whether it will start. That is enough for us to arrange the right recovery for the car and the place it is in.</p>
      </Section>
      <Steps heading="How breakdown recovery works" steps={STEPS} />
      <Section heading="Vehicles breakdown recovery covers" tone="grey">
        <p>A car that has broken down, a <Link href="/van-recovery-birmingham/" className="font-semibold text-safety-dark hover:underline">van that will not start</Link>, a motorbike that has stopped, or an electric or hybrid vehicle with a fault — we recover all of them in Birmingham.</p>
        <p>
          If your vehicle needs breakdown recovery in Birmingham, call 
          <a href="tel:+447725943641" className="font-semibold text-safety-dark hover:underline">
            07725 943641
          </a> 
          and tell us what has happened to it.
        </p>
      </Section>
      <Section heading="If your car is stuck in Birmingham">
        <p>A car can get stuck after a breakdown in more ways than a flat battery: a wheel that will not turn, a car that has rolled onto a soft verge, or a car that will not move at all. Tell us what the car is doing — or not doing — when you call, and whether it can roll. That tells us how to load it.</p>
        <p>Stay somewhere safe while you wait, and keep your phone with you. If the car is on a busy road, move away from the traffic before you call.</p>
      </Section>
      <Section heading="Common reasons cars break down in Birmingham" tone="grey">
        <p>A flat battery is the most common reason a car will not start — the lights were left on, the car has been standing, cold weather has weakened an old battery, or the battery has simply reached the end of its life. If the battery is flat, a <Link href="/services/jump-start/" className="font-semibold text-safety-dark hover:underline">jump start</Link> may get the car going again; if the battery will not hold a charge, the car needs recovery instead.</p>
        <p>A burst tyre or a puncture can stop a car where it stands. If the car carries a spare wheel, a <Link href="/services/tyre-change/" className="font-semibold text-safety-dark hover:underline">tyre change</Link> can get it moving again; if there is no spare, or the wheel itself is damaged, recovery is the answer. A warning light on the dashboard, an engine that overheats, or a car that has run out of fuel are the other common reasons — an empty tank is covered by <Link href="/services/fuel-delivery/" className="font-semibold text-safety-dark hover:underline">fuel delivery</Link>, and anything else is covered by breakdown recovery. Whatever stopped your car, you do not need to work out the cause before you ring. Tell us what you noticed and whether the car will start, and we will arrange the right help for it.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about breakdown recovery" />
      <RelatedLinks heading="Related to breakdown recovery" links={RELATED} />
      <CallCta heading="Need breakdown recovery now?" text="Call us now for breakdown recovery in Birmingham. We are open 24 hours a day, every day." />
    </>
  );
}
