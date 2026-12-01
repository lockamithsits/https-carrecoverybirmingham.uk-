import type { Metadata } from "next";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "How to Prepare for Safe Car Recovery | Call 07725 943641",
  description: "Waiting for recovery in Birmingham? Read how to prepare your car for safe collection, then call 07725 943641 — open 24 hours, every day, day or night.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/how-to-prepare-for-safe-recovery/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/how-to-prepare-for-safe-recovery/" },
};

const FAQS = [
    { question: "Can the car go to my own garage?", answer: "Yes. Tell us the garage and its address when you call, and we will take the car there. We can also take it to your home." },
    { question: "Do I need to stay with the car?", answer: "You do not have to stand next to the car, but stay close enough to meet the driver when they arrive. Keep your phone with you so we can reach you." },
    { question: "What if I cannot find my keys?", answer: "Tell us when you call. The car can still be collected, but the driver needs to know before they arrive." },
    { question: "Should I remove my belongings from the car?", answer: "Take anything you need with you, including bags and documents. Check the boot and the glovebox before the car is loaded." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "How to Prepare for Safe Recovery", item: "https://carrecoverybirmingham.uk/how-to-prepare-for-safe-recovery/" }
  ],
};

const RELATED = [
    { href: "/breakdown-safety-guide/", label: "Breakdown Safety Guide" },
    { href: "/services/breakdown-recovery/", label: "Breakdown Recovery" },
    { href: "/services/vehicle-transport/", label: "Vehicle Transport" },
    { href: "/motorcycle-and-4x4-recovery/", label: "Motorcycle and 4x4 Recovery" },
    { href: "/van-recovery-birmingham/", label: "Van Recovery" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="How to Prepare for Safe Car Recovery" intro="You have called for recovery. A little preparation while you wait makes the collection quicker and safer. This guide explains what to have ready, what to tell us, and what to do while you wait. Call Car Recovery Birmingham on 07725 943641 — open 24 hours a day, every day." />
      <Section heading="Have these details ready">
        <p>When you call, four things help us arrange your recovery without delay. First, your exact location — the street, the car park, a nearby landmark, or the motorway and the nearest junction. Second, the make, model and colour of the car, so the driver can find it. Third, what happened to the car, in a few words. Fourth, where the car needs to go — your home, or your garage and its address.</p>
        <p>If anything changes while you wait, such as the car moving or your phone running low, call 07725 943641 again and tell us. It is better that we hear it from you than find out at the roadside.</p>
      </Section>
      <Section heading="While you wait" tone="grey">
        <p>Get yourself somewhere safe and leave the hazard lights flashing. On a motorway, wait behind the barrier, away from the traffic. On a city street, the car itself may be the safest place — stay inside with your belt on if leaving it would put you at risk. Keep your phone switched on and with you, so we can reach you.</p>
        <p>Take your belongings with you, including bags, documents and anything in the boot. Keep children and pets with you at all times. Do not try to repair the car at the roadside, and do not stand in front of it or on the carriageway.</p>
      </Section>
      <Section heading="When the recovery vehicle arrives">
        <p>Meet the driver and point out your car. Tell them what is wrong with it, whether it rolls, and whether the steering works. Hand over the keys and check that nothing is left inside before the car is loaded.</p>
        <p>Confirm where the car is going before it is loaded. If the destination has changed since you called, say so now — it is much easier to change the plan before loading than after.</p>
      </Section>
      <Section heading="Loading: what the driver needs to know" tone="grey">
        <p>When the recovery vehicle arrives, the driver needs to know three things about your car: whether it rolls, whether the steering works, and whether you have the keys. A car that rolls can be winched or pushed onto the vehicle; a car that cannot roll may need to be lifted. Tell the driver what is wrong with it in a few words, and point out anything that is damaged — a broken wheel, a leaking fluid, a door that will not close.</p>
        <p>Hand over the keys and check that nothing is left inside before the car is loaded — bags, documents, anything in the boot and the glovebox. Confirm where the car is going before it is loaded: your home, or your garage and its address. If the destination has changed since you called, say so now — it is much easier to change the plan before loading than after. If your car is a van, a motorbike or a 4x4, the same applies: tell the driver the make and model, whether it rolls, and where it needs to go.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about preparing for recovery" />
      <RelatedLinks heading="More recovery preparation help" links={RELATED} />
      <CallCta heading="Waiting for recovery?" text="Call us now if anything has changed. We are open 24 hours a day, every day." />
    </>
  );
}
