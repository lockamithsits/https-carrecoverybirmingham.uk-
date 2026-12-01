import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section, FaqSection, CallCta, RelatedLinks } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "24/7 Car Recovery in Walsall | Call Now 07725 943641",
  description: "Broken down in Walsall? Call 07725 943641 now for 24-hour car recovery. One call is all it takes to arrange recovery, day or night, any day of the year.",
  alternates: { canonical: "https://carrecoverybirmingham.uk/areas/walsall/" },
  openGraph: { url: "https://carrecoverybirmingham.uk/areas/walsall/" },
};

const FAQS = [
    { question: "Can you recover my car from Walsall town centre?", answer: "Yes. Tell us where in the town centre your car is parked and we will arrange your recovery." },
    { question: "Can you recover my car from near the M6 in Walsall?", answer: "Yes. The M6 runs past Walsall at junctions 7 and 9. Give us a ring on 07725 943641 with the junction number and the direction you are travelling in." },
    { question: "Can you recover my car from the A34 in Walsall?", answer: "Yes. The A34 runs from Birmingham through Walsall. Tell us where on the A34 your car is and we will arrange your recovery." },
    { question: "Can you recover a car in Walsall early in the morning?", answer: "Yes. Call 07725 943641 at any hour — early morning, late at night, or any time in between." },
    { question: "Do you offer breakdown recovery in Walsall?", answer: "Yes. Breakdown recovery in Walsall is arranged by phone, 24 hours a day. Call 07725 943641 and tell us where your car is." },
    { question: "Can you recover my car in Walsall?", answer: "Yes. Tell us where in Walsall your car is — the town centre, a side street or near the M6 — and we will arrange your recovery." },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://carrecoverybirmingham.uk/" },
    { "@type": "ListItem", position: 2, name: "Areas We Cover", item: "https://carrecoverybirmingham.uk/areas-we-cover/" },
    { "@type": "ListItem", position: 3, name: "Walsall", item: "https://carrecoverybirmingham.uk/areas/walsall/" }
  ],
};

const RELATED = [
    { href: "/areas/wolverhampton/", label: "Car Recovery in Wolverhampton" },
    { href: "/areas/west-bromwich/", label: "Car Recovery in West Bromwich" },
    { href: "/areas/solihull/", label: "Car Recovery in Solihull" },
    { href: "/services/motorway-recovery/", label: "Motorway Recovery" },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero eyebrow="Car Recovery Birmingham · Open 24 Hours" title="Car Recovery in Walsall" intro="Car trouble in Walsall? Call 07725 943641 and we will arrange your recovery. The phone is answered day and night, every day. Tell us where your car is — the town centre, a side street or near the M6 — and we will arrange it from there." />
      <Section heading="Car recovery around Walsall">
        <p>Walsall is a town north-west of Birmingham. The M6 runs past Walsall at junctions 7 and 9, and the A34 runs from Birmingham through Walsall towards Stafford.</p>
        <p>Walsall town centre sits around the market and the shopping centres, and Walsall railway station is on the line between Birmingham New Street and Rugeley. The town is the centre of the leather trade in the West Midlands.</p>
      </Section>
      <Section heading="If you break down in Walsall" tone="grey">
        <p>Pull off the road if you can and switch on your hazard lights. If you are on the M6, use an emergency area if you can reach one, then leave the car from the left-hand side and wait behind the barrier. Then call 07725 943641 and give us the junction number and the direction you are travelling in.</p>
        <p>
          Walsall drivers can read our 
          <a href="/breakdown-safety-guide/" className="font-semibold text-safety-dark hover:underline">
            breakdown safety guide
          </a>
          .
        </p>
      </Section>
      <Section heading="Breakdown recovery and car recovery in Walsall">
        <p>Breakdown recovery in Walsall covers cars that have stopped and cannot be driven — on the M6, the A34, or a street in the town centre. Car recovery in Walsall is arranged the same way: one call on 07725 943641, day or night.</p>
        <p>Tell us where the car is and what has happened to it, and we will arrange the recovery from there.</p>
      </Section>
      <Section heading="More car recovery services in Walsall" tone="grey">
        <p>Breakdown recovery in Walsall covers cars that have stopped in the town centre, on the A34, or on a side street. If your car is on the M6, <Link href="/services/motorway-recovery/" className="font-semibold text-safety-dark hover:underline">motorway recovery</Link> applies — the M6 runs past Walsall at junctions 7 and 9. Tell us the junction number and the direction you are travelling in.</p>
        <p>If the car needs to be moved but cannot be driven — a car with no MOT, a car that has just been bought, or a project car — <Link href="/services/vehicle-transport/" className="font-semibold text-safety-dark hover:underline">vehicle transport</Link> moves it from one place to another. If the battery is flat, a <Link href="/services/jump-start/" className="font-semibold text-safety-dark hover:underline">jump start</Link> may get it going; if the tank is empty, <Link href="/services/fuel-delivery/" className="font-semibold text-safety-dark hover:underline">fuel delivery</Link> brings enough fuel to reach a petrol station. If the car cannot be driven at all, it goes onto the flatbed for the journey to your home or your garage.</p>
      </Section>
      <FaqSection faqs={FAQS} heading="Questions about car recovery in Walsall" />
      <RelatedLinks heading="More car recovery near Walsall" links={RELATED} />
      <CallCta heading="Broken down in Walsall?" text="Call us now for car recovery in Walsall. We are open 24 hours a day, every day." />
    </>
  );
}
