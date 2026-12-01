import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "Motorcycle and 4x4 Recovery Birmingham | Call 07725 943641",
  description: "Motorbike or 4x4 broken down in Birmingham? Call 07725 943641 now for 24-hour motorcycle and 4x4 recovery, day or night, any day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/motorcycle-and-4x4-recovery/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/motorcycle-and-4x4-recovery/" },
};

const FAQS = [
    { question: "Can you recover a motorbike that will not start?", answer: "Yes. Tell us the make and model and where the bike is, and we will arrange the recovery." },
    { question: "My motorbike has fallen over. Can you still collect it?", answer: "Yes. Tell us when you call, so the driver knows the bike may need extra care when it is loaded." },
    { question: "Can you recover a 4x4 that is stuck off the road?", answer: "Tell us where the 4x4 is and whether it can roll. We will arrange the recovery from there." },
    { question: "What should I tell you about my 4x4 when I call?", answer: "The make and model, where it is, whether it can roll, and where it needs to go. That is enough for us to arrange the recovery." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Motorcycle and 4x4 Recovery", item: "https://carrecoverybirmingham.uk/motorcycle-and-4x4-recovery/" }
  ],
};

const RELATED = [
    { href: "/services/breakdown-recovery/", label: "Breakdown Recovery" },
    { href: "/services/vehicle-transport/", label: "Vehicle Transport" },
    { href: "/services/flatbed-wheel-lift-towing/", label: "Flatbed and Wheel-Lift Towing" },
    { href: "/how-to-prepare-for-safe-recovery/", label: "How to Prepare for Safe Recovery" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Motorcycle and 4x4 Recovery in Birmingham" intro="We recover motorbikes and 4x4s in Birmingham, as well as cars and vans. This page explains how each one is collected, what to tell us when you call, and what to have ready. Call us on 07725 943641 — we are open 24 hours a day, every day." />
      <Section heading="Motorbike recovery">
        <p>A motorbike is loaded upright and secured for the journey. It is never ridden onto the recovery vehicle. Tell us the make and model when you call, and whether the bike rolls and steers. If the bike has been dropped or has fallen over, say so — the driver needs to know before they arrive, so the bike gets the care it needs when it is loaded.</p>
        <p>We can take the bike to your home or your garage. Stay somewhere safe while you wait, and keep your helmet and your belongings with you.</p>
      </Section>
      <Section heading="4x4 recovery" tone="grey">
        <p>A 4x4 is heavier and taller than a car, and it may sit higher off the ground. Tell us the make and model, where the vehicle is, and whether it can roll. If it is stuck off the road, tell us that too, and describe the ground around it if you can.</p>
        <p>If the 4x4 cannot roll, it may need to be winched onto the vehicle. Knowing this in advance means the right equipment is brought. We can take the 4x4 to your home or your garage, just like a car.</p>
      </Section>
      <Section heading="Electric and hybrid vehicles">
        <p>If your car is electric or hybrid, say so when you call. The high-voltage battery needs different handling from a petrol or diesel car, and the driver needs to know before they arrive.</p>
        <p>Tell us the make and model, where the car is, and what has happened to it. We will arrange the recovery from there, and we can take the car to your home or your garage.</p>
      </Section>
      <Section heading="When a motorbike needs recovery" tone="grey">
        <p>Motorbikes stop for the same faults as cars — a battery that has gone flat, a tyre that has gone flat, or a bike that has been dropped and will not start. A flat battery may be fixed by a <Link href="/services/jump-start/" className="font-semibold text-safety-dark hover:underline">jump start</Link>, and a flat tyre by a <Link href="/services/tyre-change/" className="font-semibold text-safety-dark hover:underline">tyre change</Link>, if the bike carries a spare wheel. If the bike will not start at all, it is loaded upright and secured for the journey to your home or your garage.</p>
        <p>A 4x4 can need recovery after a breakdown on the road, or after it has gone off the road and become stuck — on soft ground, in mud, or on a verge. Tell us where the 4x4 is, whether it can roll, and describe the ground around it if you can. If it cannot roll, it may need to be winched onto the vehicle. Both motorbikes and 4x4s are covered by <Link href="/services/breakdown-recovery/" className="font-semibold text-safety-dark hover:underline">breakdown recovery</Link> and <Link href="/services/flatbed-wheel-lift-towing/" className="font-semibold text-safety-dark hover:underline">flatbed and wheel-lift towing</Link>, in Birmingham and the towns around it — see the <Link href="/areas-we-cover/" className="font-semibold text-safety-dark hover:underline">areas we cover</Link>. Our guide on <Link href="/how-to-prepare-for-safe-recovery/" className="font-semibold text-safety-dark hover:underline">how to prepare for safe recovery</Link> explains what to have ready while you wait.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about motorcycle and 4x4 recovery" />
      <RelatedLinks heading="Motorcycle and 4x4 recovery help" links={RELATED} />
      <CallCta heading="Motorbike or 4x4 broken down?" text="Call us now for recovery in Birmingham. We are open 24 hours a day, every day." />
    </>
  );
}
