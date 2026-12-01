import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "How to Jump Start a Car Safely | Call 07725 943641",
  description: "Flat battery? Learn how to jump start a car safely, step by step, and when to call 07725 943641 for 24-hour jump start help in Birmingham, day or night.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/how-to-jump-start-a-car/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/how-to-jump-start-a-car/" },
};

const FAQS = [
    { question: "Can I jump start a car on my own?", answer: "You need a second car with a charged battery, or a jump pack. If there is no other car nearby, call 07725 943641 and we will arrange help." },
    { question: "What if the car still will not start after a jump start?", answer: "Stop trying after two attempts. The fault may be the starter, the alternator or the battery itself. Call 07725 943641 and we will arrange recovery." },
    { question: "Can you jump start an electric car?", answer: "An electric car has a high-voltage battery that must never be jump started like a petrol or diesel car. Call 07725 943641 and tell us it is an electric car." },
    { question: "Can I jump start a car in wet weather?", answer: "Light rain is usually fine, but keep the battery terminals and the lead clips as dry as you can. If the battery looks damaged or is leaking, do not jump start it — call 07725 943641 instead." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "How to Jump Start a Car", item: "https://carrecoverybirmingham.uk/how-to-jump-start-a-car/" }
  ],
};

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Jump Start a Car",
  description:
    "How to jump start a car with jump leads, step by step, and when to call Car Recovery Birmingham on 07725 943641 instead.",
  step: [
    { "@type": "HowToStep", position: 1, text: "Park the working car close to the flat car, without the two cars touching." },
    { "@type": "HowToStep", position: 2, text: "Connect the red lead to the positive terminal of the flat battery, then to the positive terminal of the working battery." },
    { "@type": "HowToStep", position: 3, text: "Connect the black lead to the negative terminal of the working battery, then to a bare metal part of the flat car, away from the battery." },
    { "@type": "HowToStep", position: 4, text: "Start the working car and let it run for a minute or two." },
    { "@type": "HowToStep", position: 5, text: "Try to start the flat car. If it starts, leave the engine running." },
    { "@type": "HowToStep", position: 6, text: "Remove the leads in the reverse order, black lead first, without letting the clips touch each other." },
  ],
};

const RELATED = [
    { href: "/services/jump-start/", label: "Jump Start" },
    { href: "/services/breakdown-recovery/", label: "Breakdown Recovery" },
    { href: "/services/fuel-delivery/", label: "Fuel Delivery" },
    { href: "/breakdown-safety-guide/", label: "Breakdown Safety Guide" },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="How to Jump Start a Car" intro="A flat battery is one of the most common reasons a car will not start. This guide explains how to jump start a car with jump leads, when it is safe to do it yourself, and when to call Car Recovery Birmingham on 07725 943641 instead. We are open 24 hours a day, every day." />
      <Section heading="Before you jump start a car">
        <p>Look at the flat battery first. If it is cracked, swollen or leaking, do not jump start it — call 07725 943641 and we will arrange help. The other car needs a charged battery of the same voltage, which for most cars is 12 volts.</p>
        <p>Switch both cars off and take the keys out before you connect anything. Keep the jump leads away from moving parts, and keep your hands clear of the fan and the belts. Never jump start the high-voltage battery of an electric car. If your electric car will not start, call us and tell us it is electric.</p>
      </Section>
      <Section heading="Jump starting step by step" tone="grey">
        <ol className="list-decimal space-y-2 pl-5">
          <li>Park the working car close to the flat car, without the two cars touching.</li>
          <li>Connect the red lead to the positive terminal of the flat battery, then to the positive terminal of the working battery.</li>
          <li>Connect the black lead to the negative terminal of the working battery, then to a bare metal part of the flat car, away from the battery.</li>
          <li>Start the working car and let it run for a minute or two.</li>
          <li>Try to start the flat car. If it starts, leave the engine running.</li>
          <li>Remove the leads in the reverse order, black lead first, without letting the clips touch each other.</li>
        </ol>
        <p>Once the car is running, leave the engine on for a while and have the battery and the charging system checked soon. A battery that keeps going flat needs attention, even if a jump start gets the car going again.</p>
      </Section>
      <Section heading="When a jump start will not help">
        <p>If the car still will not start after two tries, stop. Repeated attempts can wear out the starter and drain the working battery too. The fault may be the starter motor, the alternator, or a battery that has reached the end of its life.</p>
        <p>Call 07725 943641 and tell us the car will not start after a jump start. We will arrange recovery for you, and we can take the car to your home or your garage.</p>
      </Section>
      <Section heading="Jump pack or jump leads" tone="grey">
        <p>There are two ways to jump start a car. Jump leads need a second car with a charged battery — park it close to the flat car, without the two cars touching, and connect the leads as described above. A jump pack is a portable battery you carry in the car: connect its leads to the flat battery in the same order — red to the positive terminal first, then black to a bare metal part away from the battery — and try to start the car.</p>
        <p>If there is no second car nearby and you have no jump pack, call 07725 943641 and we will arrange help. You can also tell whether the battery is the problem before you try: a clicking sound when you turn the key often means a flat battery, and dim lights or a dashboard that will not light up point the same way. If the engine turns over but will not catch, the fault may be something else — the starter, the alternator, or the fuel — and the car may need <Link href="/services/breakdown-recovery/" className="font-semibold text-safety-dark hover:underline">breakdown recovery</Link> instead.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about jump starting a car" />
      <RelatedLinks heading="More jump-start help" links={RELATED} />
      <CallCta heading="Flat battery now?" text="Call us now for jump start help in Birmingham. We are open 24 hours a day, every day." />
    </>
  );
}
