import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "Petrol in a Diesel Car: What to Do | Call 07725 943641",
  description: "Put petrol in a diesel car? Do not start the engine. Read what to do next, then call 07725 943641 for 24-hour recovery help in Birmingham, day or night.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/petrol-in-a-diesel-car/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/petrol-in-a-diesel-car/" },
};

const FAQS = [
    { question: "Can I drive a diesel car with petrol in the tank?", answer: "No. Do not start the engine or drive the car. Call 07725 943641 and we will arrange recovery." },
    { question: "How much petrol in a diesel tank is a problem?", answer: "Any amount can cause damage once the engine runs, so do not risk it. Tell us what happened when you call and we will arrange recovery." },
    { question: "Will the tank need to be drained?", answer: "In most cases the wrong fuel has to be drained before the car can be driven again. We recover the car to a garage, where the drain is done." },
    { question: "What if I put diesel in a petrol car?", answer: "Stop the engine if it is running and call 07725 943641. Tell us you put diesel in a petrol car, and we will arrange recovery." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Petrol in a Diesel Car", item: "https://carrecoverybirmingham.uk/petrol-in-a-diesel-car/" }
  ],
};

const RELATED = [
    { href: "/services/fuel-delivery/", label: "Fuel Delivery" },
    { href: "/services/breakdown-recovery/", label: "Breakdown Recovery" },
    { href: "/services/jump-start/", label: "Jump Start" },
    { href: "/how-to-prepare-for-safe-recovery/", label: "How to Prepare for Safe Recovery" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Petrol in a Diesel Car: What to Do" intro="Putting petrol in a diesel car is easy to do, and it can damage the engine if the car is started. This guide explains what to do, what not to do, and when to call Car Recovery Birmingham on 07725 943641. We are open 24 hours a day, every day." />
      <Section heading="If you have not started the engine">
        <p>Do not turn the key and do not press the start button. Leave the car where it is. Petrol sitting in the tank does not damage the engine on its own — the damage happens when the fuel is drawn through and the engine runs on it.</p>
        <p>Call 07725 943641 and tell us you put petrol in a diesel car and that the engine has not been started. We will arrange recovery to a garage, where the tank can be drained and the car checked before it is driven again.</p>
      </Section>
      <Section heading="If you have already started or driven the car" tone="grey">
        <p>Stop somewhere safe as soon as you can and switch the engine off. Do not keep driving to the next junction or to a garage — every mile on the wrong fuel can add to the damage. If the engine starts to run roughly, pull over where it is safe and switch it off.</p>
        <p>Call 07725 943641 and tell us the engine was started. We will arrange the recovery, and we can take the car to your home or your garage.</p>
      </Section>
      <Section heading="What about diesel in a petrol car?">
        <p>Diesel in a petrol car is less harmful in small amounts, but it is still the wrong fuel, and the car should not be driven on. Do not start the engine if you have not already, and switch it off if it is running.</p>
        <p>Call 07725 943641 and tell us what happened. We will arrange recovery in the same way, and the car can be taken to your home or your garage.</p>
      </Section>
      <Section heading="How wrong fuel damages an engine" tone="grey">
        <p>Petrol and diesel are different fuels, and a diesel engine is built for diesel. Petrol does not lubricate the way diesel does, so when petrol runs through a diesel engine it can damage the fuel pump and the injectors — the parts that feed fuel to the engine. That is why the damage happens when the engine runs, not while the petrol is simply sitting in the tank. The sooner the engine is stopped, the less fuel is drawn through.</p>
        <p>Diesel in a petrol car is less harmful in small amounts, but it is still the wrong fuel: the engine may misfire, run roughly, or stop altogether. Either way, the car should not be driven on. At the garage, the tank is drained and the fuel system is checked before the car is driven again. If you are not sure which fuel went in — for example, at a pump you do not usually use — tell us when you call, and we will arrange <Link href="/services/breakdown-recovery/" className="font-semibold text-safety-dark hover:underline">breakdown recovery</Link> to a garage in the same way.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about petrol in a diesel car" />
      <RelatedLinks heading="More help with fuel problems" links={RELATED} />
      <CallCta heading="Wrong fuel in the tank?" text="Call us now for recovery help in Birmingham. We are open 24 hours a day, every day." />
    </>
  );
}
