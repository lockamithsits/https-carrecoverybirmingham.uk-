import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "24/7 Van Recovery in Birmingham | Call 07725 943641",
  description: "Van broken down in Birmingham? Call 07725 943641 now for 24-hour van recovery. We recover vans of all sizes, day or night, any day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/van-recovery-birmingham/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/van-recovery-birmingham/" },
};

const FAQS = [
    { question: "Can you recover my van in Birmingham?", answer: "Yes. Tell us the make and model of the van, where it is in Birmingham, and what has happened to it. Call 07725 943641 and we will arrange the recovery." },
    { question: "What is a van recovery service?", answer: "A van recovery service moves a van that cannot be driven — after a breakdown or an accident — to the place you agree with us on the phone. Call 07725 943641 and tell us where the van is." },
    { question: "Can you recover a van that will not start?", answer: "Yes. A van that will not start can be loaded and recovered. Tell us the van will not start when you call, and whether it can roll." },
    { question: "Can you take my van to a garage?", answer: "Yes. We take your van to the garage, your home or another address you agree with us on the phone." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Van Recovery", item: "https://carrecoverybirmingham.uk/van-recovery-birmingham/" }
  ],
};

const RELATED = [
    { href: "/services/breakdown-recovery/", label: "Breakdown Recovery" },
    { href: "/services/flatbed-wheel-lift-towing/", label: "Flatbed and Wheel-Lift Towing" },
    { href: "/services/vehicle-transport/", label: "Vehicle Transport" },
    { href: "/motorcycle-and-4x4-recovery/", label: "Motorcycle and 4x4 Recovery" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Van Recovery in Birmingham" intro="If your van has broken down in Birmingham, call Car Recovery Birmingham on 07725 943641 — the phone is answered 24 hours a day, every day. Tell us where the van is and what has happened to it, and we will arrange the recovery." />
      <Section heading="Van recovery">
        <p>A van that will not start, a van with a flat battery or a flat tyre, or a van that has been in an accident — we recover vans in Birmingham the same way we recover cars. Tell us the make and model of the van, where it is, and what has happened to it.</p>
        <p>We can take the van to your home or your garage. Stay somewhere safe while you wait.</p>
      </Section>
      <Section heading="Vans we recover" tone="grey">
        <p>We recover vans of different sizes, from small vans to larger ones. If the van is carrying a load, tell us when you call, and whether the van can roll. The driver needs to know before they arrive, so the van gets the care it needs when it is loaded.</p>
        <p>If the van cannot roll, it may have to be winched on instead. Tell us in advance, so the driver brings the right equipment for the job.</p>
      </Section>
      <Section heading="Electric and hybrid vans">
        <p>Tell us when you call if the van runs on electricity or as a hybrid. Its high-voltage battery is handled differently from a petrol or diesel van, so the driver needs to know before they arrive.</p>
        <p>Tell us the make and model, where the van is, and what has happened to it. We will arrange the recovery from there, and we can take the van to your home or your garage.</p>
      </Section>
      <Section heading="When a van needs recovery" tone="grey">
        <p>A van stops for the same faults that stop a car. The battery goes flat and the van will not start, a tyre goes flat on the road, or the van is damaged in an accident. A dead battery can often be fixed where the van stands, with a <Link href="/services/jump-start/" className="font-semibold text-safety-dark hover:underline">jump start</Link>; a punctured tyre can be swapped for the spare, if the van has one. If the van cannot be driven at all, it is loaded onto a flatbed and taken to your home or your garage — see <Link href="/services/flatbed-wheel-lift-towing/" className="font-semibold text-safety-dark hover:underline">flatbed and wheel-lift towing</Link>.</p>
        <p>Vans are recovered from the same places as cars: the motorways around Birmingham — the M6, the M5, the M42 and the M54 — the city centre, a side street, a car park, or a driveway at home. If the van is carrying a load, tell us when you call, and whether the load needs to stay with the van. If the van has run out of fuel, <Link href="/services/fuel-delivery/" className="font-semibold text-safety-dark hover:underline">fuel delivery</Link> brings enough fuel to get it to a petrol station. Vans are also covered by <Link href="/services/breakdown-recovery/" className="font-semibold text-safety-dark hover:underline">breakdown recovery</Link> and <Link href="/services/vehicle-transport/" className="font-semibold text-safety-dark hover:underline">vehicle transport</Link>, wherever they are in Birmingham and the towns around it.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about van recovery" />
      <RelatedLinks heading="Van recovery help" links={RELATED} />
      <CallCta heading="Van broken down?" text="Call us now for van recovery in Birmingham. We are open 24 hours a day, every day." />
    </>
  );
}
